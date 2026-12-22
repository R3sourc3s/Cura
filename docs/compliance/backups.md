# Backups and restore runbook

## What is backed up

Every night at 02:30 UTC the Celery job `apps.backups.tasks.nightly_backup` writes:

- `cura-backups/db/<date>/cura-db-<time>.dump`: the whole database (`pg_dump` custom format, compressed)
- `cura-backups/media/<date>/cura-media-<time>.tar.gz`: uploaded files (`MEDIA_ROOT`)

Each file's SHA-256 is stored with it and checked on restore. Backups older than 35 days are deleted, but the newest 7 are always kept.

## Setting it up (once)

1. Create a private bucket in a UK or EU region (AWS S3 `eu-west-2`, or Cloudflare R2 / Backblaze B2 with an EU jurisdiction), in an account **separate from the hosting provider**, so one compromised account can't delete both the data and its backups.
2. Create credentials that can only `PutObject`, `GetObject`, `ListBucket` and `DeleteObject` on that bucket. Turn on bucket versioning or object lock if the store supports it.
3. Set the `BACKUP_S3_*` variables on the backend **and** Celery services (see `backend/.env.example`).
4. Check the Celery service runs with `--beat` (the production compose file does).
5. Run `python manage.py backup_db` once by hand and check it lists with `python manage.py backup_db --list`.
6. Also turn on the hosting provider's own Postgres backups if it offers them. Two independent copies are better than one.

The backend image installs `pg_dump` for Postgres **16** (`PG_CLIENT_VERSION` in `backend/Dockerfile`). If the production server is upgraded, change that build argument to match. Newer tools write dumps that an older server can't restore.

## Testing a restore (every quarter, and record the result)

Restore into a scratch database, never the live one. The command refuses the live database unless `--allow-live` is passed.

```sh
createdb cura_restore_test   # on any Postgres 16 server
python manage.py restore_db latest --target-database-url postgres://USER:PASS@HOST:5432/cura_restore_test
```

Then compare record counts with the live database, for example residents, MAR entries, users and audit log rows, and write down the date, backup key, time taken and result. Drop the scratch database afterwards: it holds real resident data.

Last tested: 22 December 2026, local development database. Restored counts matched the source exactly (12 residents, 420 MAR entries, 22 users, 226 audit log entries, 6 allergies). **Not yet tested against production storage.**

## Real disaster recovery

1. Put the app into maintenance (stop the frontend and Celery) so nothing writes during the restore.
2. `python manage.py backup_db --list` and pick the backup.
3. `python manage.py restore_db <key> --target-database-url "$DATABASE_URL" --allow-live`
4. Restore uploads: download the matching `media` archive and unpack it into `MEDIA_ROOT`.
5. Restart, check record counts and a few recent records, and tell affected care homes what period was lost (anything after the backup time).
