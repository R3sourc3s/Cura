"""
Two-step login: authenticator-app codes (TOTP, RFC 6238) plus single-use recovery codes.

Flow:
1. POST /auth/login/ with username and password.
   - Two-step on: returns {"mfa_required": true, "mfa_token": ...} and no session tokens.
   - Two-step off but required for the user's role: returns {"mfa_setup_required": true, "mfa_token": ...}.
   - Otherwise: returns access and refresh tokens as before.
2. The mfa_token is a short-lived signed value naming the user. It is exchanged at
   /auth/mfa/verify/ (with a code) or /auth/mfa/setup/ + /auth/mfa/confirm/ (to enrol).

The token is bound to the user's current password hash, so a password reset invalidates it.
"""
import hashlib
import hmac
import io
import secrets
import time

import pyotp
import qrcode
import qrcode.image.svg
from django.conf import settings
from django.core import signing
from django.core.cache import cache
from django.db import transaction
from django.utils import timezone

from .models import MFADevice, MFARecoveryCode, User

ISSUER = "Cura"
TOKEN_SALT = "cura.auth.mfa"
PURPOSE_VERIFY = "verify"
PURPOSE_SETUP = "setup"
TOKEN_MAX_AGE = {PURPOSE_VERIFY: 5 * 60, PURPOSE_SETUP: 15 * 60}
MAX_FAILURES = 5
LOCKOUT_SECONDS = 15 * 60
RECOVERY_CODE_COUNT = 10
STEP_SECONDS = 30


class MFAError(Exception):
    """Raised with a message that is safe to show to the person signing in."""


# ── Policy ────────────────────────────────────────────────────────────────────

def is_required(user) -> bool:
    return user.role in settings.MFA_REQUIRED_ROLES


def confirmed_device(user):
    return MFADevice.objects.filter(user=user, confirmed_at__isnull=False).first()


def is_enabled(user) -> bool:
    return confirmed_device(user) is not None


# ── Sign-in challenge tokens ──────────────────────────────────────────────────

def _password_fingerprint(user) -> str:
    return hashlib.sha256(user.password.encode()).hexdigest()[:16]


def issue_token(user, purpose: str) -> str:
    return signing.dumps({"uid": user.pk, "p": purpose, "pw": _password_fingerprint(user)}, salt=TOKEN_SALT)


def read_token(token: str, purposes: tuple[str, ...]) -> tuple[User, str]:
    expired = MFAError("Your sign-in has expired. Please sign in again.")
    try:
        data = signing.loads(token or "", salt=TOKEN_SALT, max_age=max(TOKEN_MAX_AGE.values()))
    except signing.BadSignature:
        raise expired
    purpose = data.get("p")
    if purpose not in purposes:
        raise expired
    try:
        user = User.objects.get(pk=data.get("uid"), is_active=True)
    except User.DoesNotExist:
        raise expired
    if not hmac.compare_digest(data.get("pw", ""), _password_fingerprint(user)):
        raise expired
    # Per-purpose lifetime: re-check the timestamp against the shorter limit.
    try:
        signing.loads(token, salt=TOKEN_SALT, max_age=TOKEN_MAX_AGE[purpose])
    except signing.SignatureExpired:
        raise expired
    return user, purpose


# ── Failure lockout ───────────────────────────────────────────────────────────

def _failure_key(user) -> str:
    return f"mfa-failures:{user.pk}"


def _check_not_locked(user):
    if cache.get(_failure_key(user), 0) >= MAX_FAILURES:
        raise MFAError("Too many incorrect codes. Wait 15 minutes and try again.")


def _record_failure(user):
    key = _failure_key(user)
    if cache.add(key, 1, LOCKOUT_SECONDS):
        return
    try:
        cache.incr(key)
    except ValueError:
        cache.set(key, 1, LOCKOUT_SECONDS)


# ── Codes ─────────────────────────────────────────────────────────────────────

def _normalise(code: str) -> str:
    return "".join(ch for ch in (code or "").lower() if ch.isalnum())


def _hash_recovery(code: str) -> str:
    return hashlib.sha256(_normalise(code).encode()).hexdigest()


def _accept_totp(device: MFADevice, code: str) -> bool:
    if not (len(code) == 6 and code.isdigit()):
        return False
    totp = pyotp.TOTP(device.secret)
    now_step = int(time.time()) // STEP_SECONDS
    for step in (now_step - 1, now_step, now_step + 1):  # allow 30s of clock drift each way
        if step > device.last_used_step and hmac.compare_digest(totp.at(step * STEP_SECONDS), code):
            # Conditional update so two simultaneous requests can't both use the same code.
            updated = MFADevice.objects.filter(pk=device.pk, last_used_step__lt=step).update(last_used_step=step)
            if updated:
                device.last_used_step = step
                return True
    return False


def _accept_recovery(user, code: str) -> bool:
    match = MFARecoveryCode.objects.filter(user=user, code_hash=_hash_recovery(code), used_at__isnull=True).first()
    if not match:
        return False
    return MFARecoveryCode.objects.filter(pk=match.pk, used_at__isnull=True).update(used_at=timezone.now()) == 1


def verify(user, code: str) -> None:
    """Check an authenticator or recovery code for a user with two-step login on. Raises MFAError."""
    _check_not_locked(user)
    device = confirmed_device(user)
    if device is None:
        raise MFAError("Two-step login is not set up for this account.")
    code = _normalise(code)
    if _accept_totp(device, code) or _accept_recovery(user, code):
        cache.delete(_failure_key(user))
        return
    _record_failure(user)
    raise MFAError("That code is not right. Check your authenticator app and try again.")


def recovery_codes_remaining(user) -> int:
    return MFARecoveryCode.objects.filter(user=user, used_at__isnull=True).count()


def _new_recovery_code() -> str:
    alphabet = "abcdefghjkmnpqrstuvwxyz23456789"  # no 0/o/1/l/i, easy to read aloud
    raw = "".join(secrets.choice(alphabet) for _ in range(10))
    return f"{raw[:5]}-{raw[5:]}"


def regenerate_recovery_codes(user) -> list[str]:
    codes = [_new_recovery_code() for _ in range(RECOVERY_CODE_COUNT)]
    with transaction.atomic():
        MFARecoveryCode.objects.filter(user=user).delete()
        MFARecoveryCode.objects.bulk_create(
            [MFARecoveryCode(user=user, code_hash=_hash_recovery(c)) for c in codes]
        )
    return codes


# ── Enrolment ─────────────────────────────────────────────────────────────────

def _qr_svg(uri: str) -> str:
    img = qrcode.make(uri, image_factory=qrcode.image.svg.SvgPathImage, box_size=8, border=2)
    buf = io.BytesIO()
    img.save(buf)
    return buf.getvalue().decode()


def start_setup(user) -> dict:
    """Create (or reuse) a pending secret and return what the authenticator app needs."""
    if is_enabled(user):
        raise MFAError("Two-step login is already on for this account.")
    device, _ = MFADevice.objects.get_or_create(user=user, defaults={"secret": pyotp.random_base32()})
    label = user.email or user.username
    uri = pyotp.TOTP(device.secret).provisioning_uri(name=label, issuer_name=ISSUER)
    return {"secret": device.secret, "otpauth_url": uri, "qr_svg": _qr_svg(uri)}


def confirm_setup(user, code: str) -> list[str]:
    """Turn two-step login on once the user proves their app works. Returns new recovery codes."""
    _check_not_locked(user)
    device = MFADevice.objects.filter(user=user, confirmed_at__isnull=True).first()
    if device is None:
        raise MFAError("Start setting up two-step login first.")
    if not _accept_totp(device, _normalise(code)):
        _record_failure(user)
        raise MFAError("That code is not right. Check the time on your phone and try again.")
    cache.delete(_failure_key(user))
    device.confirmed_at = timezone.now()
    device.save(update_fields=["confirmed_at"])
    return regenerate_recovery_codes(user)


def disable(user) -> None:
    with transaction.atomic():
        MFADevice.objects.filter(user=user).delete()
        MFARecoveryCode.objects.filter(user=user).delete()
    cache.delete(_failure_key(user))
