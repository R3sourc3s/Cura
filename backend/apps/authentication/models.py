from django.contrib.auth.models import AbstractUser
from django.db import models
from cura.validators import image_upload_validators


class User(AbstractUser):
    class Role(models.TextChoices):
        ADMIN = "admin", "Admin"
        MANAGER = "manager", "Care Manager"
        NURSE = "nurse", "Nurse"
        CARER = "carer", "Carer"
        HR = "hr", "HR"
        FAMILY = "family", "Family"

    role = models.CharField(max_length=20, choices=Role.choices, default=Role.CARER)
    care_home = models.ForeignKey(
        "staff.CareHome",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="users",
    )
    phone = models.CharField(max_length=20, blank=True)
    avatar = models.ImageField(upload_to="avatars/", null=True, blank=True, validators=image_upload_validators())
    is_group_admin = models.BooleanField(
        default=False,
        help_text="Can view the cross-home Group Oversight dashboard for their care home's group.",
    )

    class Meta:
        db_table = "auth_user"

    def __str__(self):
        return f"{self.get_full_name()} ({self.role})"


class FamilyContact(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="family_contact")
    resident = models.ForeignKey(
        "residents.Resident",
        on_delete=models.CASCADE,
        related_name="family_contacts",
    )
    relationship = models.CharField(max_length=100, blank=True)

    def __str__(self):
        return f"{self.user.get_full_name()} → {self.resident}"


class MFADevice(models.Model):
    """An authenticator-app (TOTP) secret for one user. Two-step login is on once `confirmed_at` is set."""

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="mfa_device")
    secret = models.CharField(max_length=64)
    confirmed_at = models.DateTimeField(null=True, blank=True)
    # Highest 30-second time step already accepted, so a code can't be replayed.
    last_used_step = models.BigIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"MFA device for {self.user} ({'on' if self.confirmed_at else 'pending'})"


class MFARecoveryCode(models.Model):
    """A single-use recovery code, stored only as a SHA-256 hash."""

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="mfa_recovery_codes")
    code_hash = models.CharField(max_length=64, db_index=True)
    used_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
