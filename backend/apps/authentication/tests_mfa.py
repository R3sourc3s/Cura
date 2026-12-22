import time
from unittest import mock

import pyotp
from django.core.cache import cache
from django.test import override_settings
from rest_framework import status
from rest_framework.test import APITestCase

from apps.staff.models import CareHome

from . import mfa
from .models import MFADevice, User

PASSWORD = "correct-horse-battery"


def _code(device, offset_steps=0):
    return pyotp.TOTP(device.secret).at(time.time() + offset_steps * mfa.STEP_SECONDS)


@override_settings(MFA_REQUIRED_ROLES=["admin", "manager"])
class MFAFlowTests(APITestCase):
    def setUp(self):
        cache.clear()
        self.home = CareHome.objects.create(
            name="Test Home", address="1 Test St", cqc_registration_number="TEST-1",
            bed_count=10, phone="0", email="home@example.com",
        )
        self.carer = User.objects.create_user("carer", password=PASSWORD, role="carer", care_home=self.home)
        self.manager = User.objects.create_user("manager", password=PASSWORD, role="manager", care_home=self.home)
        self.admin = User.objects.create_user("admin", password=PASSWORD, role="admin", care_home=self.home)

    def login(self, username):
        return self.client.post("/api/v1/auth/login/", {"username": username, "password": PASSWORD}, format="json")

    def enrol(self, user):
        mfa.start_setup(user)
        device = MFADevice.objects.get(user=user)
        codes = mfa.confirm_setup(user, _code(device))
        device.refresh_from_db()
        return device, codes

    # ── Login responses ──────────────────────────────────────────────────────

    def test_role_without_requirement_gets_tokens_directly(self):
        resp = self.login("carer")
        self.assertEqual(resp.status_code, 200)
        self.assertIn("access", resp.data)

    def test_wrong_password_never_reveals_mfa_state(self):
        resp = self.client.post("/api/v1/auth/login/", {"username": "manager", "password": "nope"}, format="json")
        self.assertEqual(resp.status_code, 401)
        self.assertNotIn("mfa_token", resp.data)

    def test_required_role_must_set_up_before_getting_tokens(self):
        resp = self.login("manager")
        self.assertEqual(resp.status_code, 200)
        self.assertTrue(resp.data["mfa_setup_required"])
        self.assertNotIn("access", resp.data)
        token = resp.data["mfa_token"]

        setup = self.client.post("/api/v1/auth/mfa/setup/", {"mfa_token": token}, format="json")
        self.assertEqual(setup.status_code, 200)
        self.assertIn("<svg", setup.data["qr_svg"])
        code = pyotp.TOTP(setup.data["secret"]).now()

        confirm = self.client.post("/api/v1/auth/mfa/confirm/", {"mfa_token": token, "code": code}, format="json")
        self.assertEqual(confirm.status_code, 200)
        self.assertEqual(len(confirm.data["recovery_codes"]), mfa.RECOVERY_CODE_COUNT)
        self.assertIn("access", confirm.data)
        self.assertTrue(mfa.is_enabled(self.manager))

    def test_enrolled_user_needs_a_code(self):
        device, _ = self.enrol(self.carer)
        resp = self.login("carer")
        self.assertTrue(resp.data["mfa_required"])
        self.assertNotIn("access", resp.data)

        verify = self.client.post("/api/v1/auth/mfa/verify/",
                                  {"mfa_token": resp.data["mfa_token"], "code": _code(device, 1)}, format="json")
        self.assertEqual(verify.status_code, 200)
        self.assertIn("access", verify.data)

    # ── Code handling ────────────────────────────────────────────────────────

    def test_code_cannot_be_reused(self):
        device, _ = self.enrol(self.carer)
        code = _code(device, 1)
        mfa.verify(self.carer, code)
        with self.assertRaises(mfa.MFAError):
            mfa.verify(self.carer, code)

    def test_setup_code_cannot_be_replayed_at_login(self):
        mfa.start_setup(self.carer)
        device = MFADevice.objects.get(user=self.carer)
        code = _code(device)
        mfa.confirm_setup(self.carer, code)
        with self.assertRaises(mfa.MFAError):
            mfa.verify(self.carer, code)

    def test_recovery_code_works_once(self):
        _, codes = self.enrol(self.carer)
        mfa.verify(self.carer, codes[0].upper())  # case and dash are forgiven
        self.assertEqual(mfa.recovery_codes_remaining(self.carer), mfa.RECOVERY_CODE_COUNT - 1)
        with self.assertRaises(mfa.MFAError):
            mfa.verify(self.carer, codes[0])

    def test_lockout_after_repeated_failures(self):
        device, _ = self.enrol(self.carer)
        for _ in range(mfa.MAX_FAILURES):
            with self.assertRaises(mfa.MFAError):
                mfa.verify(self.carer, "000000")
        with self.assertRaisesMessage(mfa.MFAError, "Too many"):
            mfa.verify(self.carer, _code(device, 1))

    # ── Challenge token ──────────────────────────────────────────────────────

    def test_token_is_rejected_after_password_change(self):
        self.enrol(self.carer)
        token = self.login("carer").data["mfa_token"]
        self.carer.set_password("a-new-password-123")
        self.carer.save()
        with self.assertRaises(mfa.MFAError):
            mfa.read_token(token, (mfa.PURPOSE_VERIFY,))

    def test_setup_token_cannot_be_used_to_verify(self):
        token = self.login("manager").data["mfa_token"]
        resp = self.client.post("/api/v1/auth/mfa/verify/", {"mfa_token": token, "code": "123456"}, format="json")
        self.assertEqual(resp.status_code, 401)

    def test_verify_token_expires(self):
        self.enrol(self.carer)
        token = self.login("carer").data["mfa_token"]
        later = time.time() + mfa.TOKEN_MAX_AGE[mfa.PURPOSE_VERIFY] + 5
        with mock.patch("django.core.signing.time.time", return_value=later):
            with self.assertRaises(mfa.MFAError):
                mfa.read_token(token, (mfa.PURPOSE_VERIFY,))

    def test_setup_token_cannot_reset_an_existing_device(self):
        self.enrol(self.carer)
        token = mfa.issue_token(self.carer, mfa.PURPOSE_SETUP)
        resp = self.client.post("/api/v1/auth/mfa/setup/", {"mfa_token": token}, format="json")
        self.assertEqual(resp.status_code, 400)

    # ── Managing it ──────────────────────────────────────────────────────────

    def test_required_role_cannot_disable(self):
        device, _ = self.enrol(self.manager)
        self.client.force_authenticate(self.manager)
        resp = self.client.post("/api/v1/auth/mfa/disable/",
                                {"password": PASSWORD, "code": _code(device, 1)}, format="json")
        self.assertEqual(resp.status_code, 403)

    def test_optional_role_can_disable_with_password_and_code(self):
        device, _ = self.enrol(self.carer)
        self.client.force_authenticate(self.carer)
        resp = self.client.post("/api/v1/auth/mfa/disable/",
                                {"password": PASSWORD, "code": _code(device, 1)}, format="json")
        self.assertEqual(resp.status_code, 200)
        self.assertFalse(mfa.is_enabled(self.carer))

    def test_admin_can_reset_staff_in_same_home_but_not_self(self):
        self.enrol(self.carer)
        self.client.force_authenticate(self.admin)
        self.assertEqual(self.client.post(f"/api/v1/auth/users/{self.carer.pk}/mfa/reset/").status_code, 200)
        self.assertFalse(mfa.is_enabled(self.carer))
        self.assertEqual(self.client.post(f"/api/v1/auth/users/{self.admin.pk}/mfa/reset/").status_code, 403)

    def test_admin_cannot_reset_staff_in_another_home(self):
        other_home = CareHome.objects.create(
            name="Other", address="2 Test St", cqc_registration_number="TEST-2",
            bed_count=5, phone="0", email="other@example.com",
        )
        outsider = User.objects.create_user("outsider", password=PASSWORD, role="carer", care_home=other_home)
        self.enrol(outsider)
        self.client.force_authenticate(self.admin)
        self.assertEqual(self.client.post(f"/api/v1/auth/users/{outsider.pk}/mfa/reset/").status_code, 404)
        self.assertTrue(mfa.is_enabled(outsider))

    def test_carer_cannot_reset_anyone(self):
        self.enrol(self.manager)
        self.client.force_authenticate(self.carer)
        self.assertEqual(self.client.post(f"/api/v1/auth/users/{self.manager.pk}/mfa/reset/").status_code, 403)

    def test_me_reports_mfa_status(self):
        self.enrol(self.carer)
        self.client.force_authenticate(User.objects.get(pk=self.carer.pk))  # fresh, as a real request loads it
        self.assertTrue(self.client.get("/api/v1/auth/me/").data["mfa_enabled"])
