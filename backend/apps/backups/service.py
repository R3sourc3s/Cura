"""
Database and uploads backups.

A backup run writes two objects to the store:
  <prefix>/db/<YYYY-MM-DD>/cura-db-<timestamp>.dump      pg_dump custom format (compressed)
  <prefix>/media/<YYYY-MM-DD>/cura-media-<timestamp>.tar.gz   everything under MEDIA_ROOT

Each object carries its SHA-256 in metadata, checked again on restore. Old backups are
pruned after BACKUP_RETENTION_DAYS, but the newest BACKUP_MIN_KEEP database backups are
always kept, so a run of failures can never empty the store.
"""
import hashlib
import logging
import os
import shutil
import subprocess
import tarfile
import tempfile
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
from pathlib import Path

from django.conf import settings
from django.core.cache import cache
from django.db import connection

logger = logging.getLogger("cura.backups")

LAST_SUCCESS_CACHE_KEY = "backups:last_success"


class BackupError(Exception):
    pass


@dataclass
class StoredObject:
    key: str
    size: int
    modified: datetime


# ── Stores ────────────────────────────────────────────────────────────────────

class S3Store:
    def __init__(self):
        import boto3

        if not settings.BACKUP_S3_BUCKET:
            raise BackupError("BACKUP_S3_BUCKET is not set.")
        self.bucket = settings.BACKUP_S3_BUCKET
        self.client = boto3.client(
            "s3",
            region_name=settings.BACKUP_S3_REGION,
            endpoint_url=settings.BACKUP_S3_ENDPOINT_URL,
            aws_access_key_id=settings.BACKUP_S3_ACCESS_KEY_ID or None,
            aws_secret_access_key=settings.BACKUP_S3_SECRET_ACCESS_KEY or None,
        )

    def put(self, key: str, path: Path, sha256: str):
        extra = {"Metadata": {"sha256": sha256}}
        if settings.BACKUP_S3_SERVER_SIDE_ENCRYPTION:
            extra["ServerSideEncryption"] = "AES256"
        self.client.upload_file(str(path), self.bucket, key, ExtraArgs=extra)

    def get(self, key: str, dest: Path) -> str | None:
        self.client.download_file(self.bucket, key, str(dest))
        head = self.client.head_object(Bucket=self.bucket, Key=key)
        return head.get("Metadata", {}).get("sha256")

    def list(self, prefix: str) -> list[StoredObject]:
        out = []
        paginator = self.client.get_paginator("list_objects_v2")
        for page in paginator.paginate(Bucket=self.bucket, Prefix=prefix):
            for obj in page.get("Contents", []):
                out.append(StoredObject(obj["Key"], obj["Size"], obj["LastModified"]))
        return out

    def delete(self, key: str):
        self.client.delete_object(Bucket=self.bucket, Key=key)


class LocalStore:
    """A directory on disk, for development and for testing restores. Not a real backup."""

    def __init__(self, root):
        self.root = Path(root)
        self.root.mkdir(parents=True, exist_ok=True)

    def _path(self, key):
        path = (self.root / key).resolve()
        if self.root.resolve() not in path.parents:
            raise BackupError(f"Key escapes the backup directory: {key}")
        return path

    def put(self, key, path, sha256):
        dest = self._path(key)
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(path, dest)
        dest.with_name(dest.name + ".sha256").write_text(sha256)

    def get(self, key, dest):
        src = self._path(key)
        shutil.copyfile(src, dest)
        checksum = src.with_name(src.name + ".sha256")
        return checksum.read_text().strip() if checksum.exists() else None

    def list(self, prefix):
        out = []
        for p in self.root.rglob("*"):
            key = p.relative_to(self.root).as_posix()
            if p.is_file() and not key.endswith(".sha256") and key.startswith(prefix):
                st = p.stat()
                out.append(StoredObject(key, st.st_size, datetime.fromtimestamp(st.st_mtime, tz=timezone.utc)))
        return out

    def delete(self, key):
        path = self._path(key)
        path.unlink(missing_ok=True)
        path.with_name(path.name + ".sha256").unlink(missing_ok=True)


def get_store(local_dir=None):
    return LocalStore(local_dir) if local_dir else S3Store()


# ── Helpers ───────────────────────────────────────────────────────────────────

def _sha256(path: Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def _pg_env(db: dict) -> dict:
    """libpq connection settings as environment variables, so the password never appears in `ps`."""
    env = os.environ.copy()
    for var, value in (("PGHOST", db.get("HOST")), ("PGPORT", db.get("PORT")), ("PGUSER", db.get("USER")),
                       ("PGPASSWORD", db.get("PASSWORD")), ("PGDATABASE", db.get("NAME"))):
        if value:
            env[var] = str(value)
    sslmode = (db.get("OPTIONS") or {}).get("sslmode")
    if sslmode:
        env["PGSSLMODE"] = sslmode
    return env


def _run(cmd: list[str], env: dict):
    result = subprocess.run(cmd, env=env, capture_output=True, text=True)
    if result.returncode != 0:
        # stderr from pg tools doesn't include the password (it's only in the environment).
        raise BackupError(f"{cmd[0]} failed: {result.stderr.strip()[-2000:]}")


def _prefix(kind: str) -> str:
    return f"{settings.BACKUP_S3_PREFIX.strip('/')}/{kind}/"


# ── Backup ────────────────────────────────────────────────────────────────────

def run_backup(store, include_media=True, prune=True) -> dict:
    if connection.vendor != "postgresql":
        raise BackupError("Backups need PostgreSQL (DATABASE_URL points at another database).")

    now = datetime.now(timezone.utc)
    stamp = now.strftime("%Y%m%dT%H%M%SZ")
    day = now.strftime("%Y-%m-%d")
    result = {"started_at": now.isoformat(), "objects": []}

    with tempfile.TemporaryDirectory(prefix="cura-backup-") as tmp:
        dump = Path(tmp) / "db.dump"
        _run(["pg_dump", "--format=custom", "--no-owner", "--no-acl", f"--file={dump}"],
             _pg_env(settings.DATABASES["default"]))
        db_key = f"{_prefix('db')}{day}/cura-db-{stamp}.dump"
        checksum = _sha256(dump)
        store.put(db_key, dump, checksum)
        result["objects"].append({"key": db_key, "bytes": dump.stat().st_size, "sha256": checksum})

        media_root = Path(settings.MEDIA_ROOT)
        if include_media and media_root.is_dir() and any(media_root.iterdir()):
            archive = Path(tmp) / "media.tar.gz"
            with tarfile.open(archive, "w:gz") as tar:
                tar.add(media_root, arcname="media")
            media_key = f"{_prefix('media')}{day}/cura-media-{stamp}.tar.gz"
            checksum = _sha256(archive)
            store.put(media_key, archive, checksum)
            result["objects"].append({"key": media_key, "bytes": archive.stat().st_size, "sha256": checksum})

    if prune:
        result["pruned"] = prune_old(store)
    result["finished_at"] = datetime.now(timezone.utc).isoformat()
    cache.set(LAST_SUCCESS_CACHE_KEY, result, None)
    logger.info("backup.success %s", ", ".join(o["key"] for o in result["objects"]))
    return result


def prune_old(store, now=None) -> list[str]:
    now = now or datetime.now(timezone.utc)
    cutoff = now - timedelta(days=settings.BACKUP_RETENTION_DAYS)
    deleted = []
    for kind in ("db", "media"):
        objects = sorted(store.list(_prefix(kind)), key=lambda o: o.modified, reverse=True)
        for obj in objects[settings.BACKUP_MIN_KEEP:]:
            if obj.modified < cutoff:
                store.delete(obj.key)
                deleted.append(obj.key)
    return deleted


# ── Restore ───────────────────────────────────────────────────────────────────

def list_backups(store, kind="db") -> list[StoredObject]:
    return sorted(store.list(_prefix(kind)), key=lambda o: o.modified, reverse=True)


def restore_database(store, key: str, target_db: dict) -> None:
    """Download a database backup, check its checksum, and pg_restore it into target_db."""
    with tempfile.TemporaryDirectory(prefix="cura-restore-") as tmp:
        dump = Path(tmp) / "db.dump"
        expected = store.get(key, dump)
        actual = _sha256(dump)
        if expected and expected != actual:
            raise BackupError(f"Checksum mismatch for {key}: expected {expected}, got {actual}.")
        _run(["pg_restore", "--clean", "--if-exists", "--no-owner", "--no-acl", "--exit-on-error",
              "--single-transaction", f"--dbname={target_db['NAME']}", str(dump)], _pg_env(target_db))
