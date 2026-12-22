import environ
from django.conf import settings
from django.core.management.base import BaseCommand, CommandError

from apps.backups import service


class Command(BaseCommand):
    help = (
        "Restore a database backup into a target database. Use this to test backups: restore into "
        "a scratch database, not the live one."
    )

    def add_arguments(self, parser):
        parser.add_argument("key", help='Backup key from `backup_db --list`, or "latest".')
        parser.add_argument("--target-database-url", required=True,
                            help="postgres:// URL of the database to restore into. Its contents are replaced.")
        parser.add_argument("--local-dir", help="Read from this directory instead of S3.")
        parser.add_argument("--allow-live", action="store_true",
                            help="Allow restoring over the database this app is using. Only for real disaster recovery.")

    def handle(self, *args, **opts):
        target = environ.Env.db_url_config(opts["target_database_url"])
        live = settings.DATABASES["default"]
        is_live = all(str(target.get(k) or "") == str(live.get(k) or "") for k in ("HOST", "PORT", "NAME"))
        if is_live and not opts["allow_live"]:
            raise CommandError("That is the live database. Restore into a scratch database, or pass --allow-live.")

        try:
            store = service.get_store(opts["local_dir"])
            key = opts["key"]
            if key == "latest":
                backups = service.list_backups(store)
                if not backups:
                    raise CommandError("No backups found.")
                key = backups[0].key
            self.stdout.write(f"Restoring {key} into {target.get('NAME')} on {target.get('HOST')}…")
            service.restore_database(store, key, target)
        except service.BackupError as exc:
            raise CommandError(str(exc))
        self.stdout.write(self.style.SUCCESS("Restore finished. Check the record counts before relying on it."))
