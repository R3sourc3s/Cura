import json

from django.core.management.base import BaseCommand, CommandError

from apps.backups import service


class Command(BaseCommand):
    help = "Back up the database (and uploaded files) to the configured S3 bucket, then prune old backups."

    def add_arguments(self, parser):
        parser.add_argument("--local-dir", help="Write to this directory instead of S3 (development and restore tests only).")
        parser.add_argument("--no-media", action="store_true", help="Skip uploaded files.")
        parser.add_argument("--no-prune", action="store_true", help="Keep old backups.")
        parser.add_argument("--list", action="store_true", help="List existing database backups and exit.")

    def handle(self, *args, **opts):
        try:
            store = service.get_store(opts["local_dir"])
            if opts["list"]:
                for obj in service.list_backups(store):
                    self.stdout.write(f"{obj.modified:%Y-%m-%d %H:%M} UTC  {obj.size / 1e6:8.1f} MB  {obj.key}")
                return
            result = service.run_backup(store, include_media=not opts["no_media"], prune=not opts["no_prune"])
        except service.BackupError as exc:
            raise CommandError(str(exc))
        self.stdout.write(self.style.SUCCESS(json.dumps(result, indent=2)))
