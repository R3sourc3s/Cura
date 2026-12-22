import tempfile
from datetime import datetime, timedelta, timezone
from pathlib import Path
from unittest import mock

from django.test import SimpleTestCase, override_settings

from . import service, tasks

NOW = datetime(2026, 12, 22, 3, 0, tzinfo=timezone.utc)


class FakeStore:
    def __init__(self, ages_days):
        self.objects = {
            f"cura-backups/db/{i}.dump": service.StoredObject(f"cura-backups/db/{i}.dump", 1, NOW - timedelta(days=d))
            for i, d in enumerate(ages_days)
        }

    def list(self, prefix):
        return [o for k, o in self.objects.items() if k.startswith(prefix)]

    def delete(self, key):
        del self.objects[key]


@override_settings(BACKUP_S3_PREFIX="cura-backups", BACKUP_RETENTION_DAYS=35, BACKUP_MIN_KEEP=7)
class PruneTests(SimpleTestCase):
    def test_deletes_only_backups_past_retention(self):
        store = FakeStore(list(range(40)))  # one a day for 40 days
        deleted = service.prune_old(store, now=NOW)
        self.assertEqual(len(deleted), 4)  # days 36-39
        self.assertEqual(len(store.objects), 36)

    def test_always_keeps_the_newest_backups_even_if_old(self):
        store = FakeStore([100, 101, 102, 103, 104, 105, 106, 107, 108])  # backups stopped months ago
        service.prune_old(store, now=NOW)
        self.assertEqual(len(store.objects), 7)


class LocalStoreTests(SimpleTestCase):
    def test_round_trip_and_checksum_mismatch(self):
        with tempfile.TemporaryDirectory() as root, tempfile.TemporaryDirectory() as work:
            store = service.LocalStore(root)
            src = Path(work) / "a.dump"
            src.write_bytes(b"backup bytes")
            store.put("cura-backups/db/a.dump", src, service._sha256(src))
            self.assertEqual([o.key for o in store.list("cura-backups/db/")], ["cura-backups/db/a.dump"])

            (Path(root) / "cura-backups/db/a.dump").write_bytes(b"tampered")
            with mock.patch.object(service, "_run") as run:
                with self.assertRaisesMessage(service.BackupError, "Checksum mismatch"):
                    service.restore_database(store, "cura-backups/db/a.dump", {"NAME": "scratch"})
                run.assert_not_called()

    def test_key_cannot_escape_directory(self):
        with tempfile.TemporaryDirectory() as root:
            with self.assertRaises(service.BackupError):
                service.LocalStore(root).delete("../../etc/passwd")


class PgEnvTests(SimpleTestCase):
    def test_password_goes_in_environment_not_arguments(self):
        env = service._pg_env({"HOST": "db", "PORT": 5432, "USER": "cura", "PASSWORD": "s3cret", "NAME": "cura"})
        self.assertEqual(env["PGPASSWORD"], "s3cret")
        self.assertEqual(env["PGHOST"], "db")


class NightlyTaskTests(SimpleTestCase):
    @override_settings(BACKUP_S3_BUCKET="")
    def test_skips_and_warns_when_not_configured(self):
        with self.assertLogs("cura.backups", level="WARNING"):
            self.assertEqual(tasks.nightly_backup(), {"skipped": True})
