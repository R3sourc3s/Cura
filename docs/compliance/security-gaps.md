# Security gaps found in the code

Found on 22 December 2026 by reading the code and production config. Each one is something a Cyber Essentials assessor, a DSPT assessment or a care home's due diligence is likely to catch. Ordered by priority.

| # | Gap | Why it matters | Blocks | Suggested fix |
| --- | --- | --- | --- | --- |
| 1 | **No multi-factor authentication** for staff logins | Cyber Essentials expects MFA on cloud services wherever it's available, and DSPT asks about it for remote access to health data | Cyber Essentials, DSPT, customer due diligence | TOTP (authenticator app) for admin, manager and nurse roles first, then everyone. Also turn on MFA for Cura's own Railway, GitHub, OpenAI, Anthropic and email accounts |
| 2 | **No database backups** defined anywhere in the repo or production compose file | Losing care records is a reportable incident and a CQC problem for the home | DSPT, customer due diligence | Turn on Railway Postgres backups (or a nightly `pg_dump` to separate storage), keep 30 days, and test a restore once a quarter. Write down the result |
| 3 | **Uploaded files are stored on the container's local disk** (`MEDIA_ROOT`, no volume in `docker-compose.prod.yml`) | Resident documents, photos and staff files may be lost on redeploy and are not backed up | Customer due diligence, DSPT | Move uploads to private object storage (S3-compatible, UK/EU region) with encryption and backups, or at least a persistent, backed-up volume |
| 4 | **Login rate limit is 10 per minute** (`auth_login` throttle) | Cyber Essentials requires no more than 10 password guesses in 5 minutes, or a lockout after 10 failed attempts | Cyber Essentials | Lower to 10 per 5 minutes per account and IP, or lock the account for 15 minutes after 10 failures |
| 5 | **Logins and record views are not logged.** The audit log covers creates, edits and deletes only | Homes need to answer "who looked at this resident's record?" for safeguarding and subject access requests | DSPT, customer due diligence | Log successful and failed logins (user, time, IP) and reads of resident records |
| 6 | **Resident names are sent to OpenAI and Anthropic** in AI prompts | Unnecessary identifiable health data going to the US. Hard to justify in a DPIA | DPIA, DSPT | Send initials or "the resident" instead. See [subprocessors.md](subprocessors.md) |
| 7 | **Django admin is public at `/admin/`** | A login page for superusers exposed to the internet is the first thing scanners try | Cyber Essentials (secure configuration) | Restrict by IP or VPN, move to an unguessable path, and require MFA for superusers |

## Already in place

These were checked in the code and can be stated to customers.

- HTTPS enforced with HSTS (1 year, preload), secure and HTTP-only cookies, `X-Frame-Options: DENY`, no-sniff, strict referrer policy (`backend/cura/settings/production.py`)
- `DEBUG` off and explicit `ALLOWED_HOSTS` in production
- Short-lived JWT access tokens (60 minutes) with rotating, blacklisted refresh tokens
- Django password validators, including the common-password deny list
- Rate limits on all endpoints, with tighter limits on writes, uploads, AI and password reset
- Role-based access with six roles and a separate family portal
- Change history (who, when, which fields) on care, medication, incident and staff records
- Medication safety checks: allergies (including drug classes), duplicate doses, PRN interval and daily maximum, with reasons recorded for overrides
- Sentry runs with `send_default_pii=False`
- Dependencies kept current, with `pip-audit` available in dev requirements
