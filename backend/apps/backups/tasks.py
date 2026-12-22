import logging

from celery import shared_task
from django.conf import settings

from . import service

logger = logging.getLogger("cura.backups")


@shared_task
def nightly_backup():
    if not settings.BACKUP_S3_BUCKET:
        # Not configured (development). Logged as a warning so production misconfiguration shows up in Sentry.
        logger.warning("backup.skipped BACKUP_S3_BUCKET is not set; no backup was taken.")
        return {"skipped": True}
    try:
        return service.run_backup(service.get_store())
    except Exception:
        logger.exception("backup.failed")
        raise
