from rest_framework import status

from cura.test_utils import TenantIsolationTestCase
from apps.staff.models import Wing


class WingTenantIsolationTests(TenantIsolationTestCase):
    def setUp(self):
        super().setUp()
        self.wing_a = Wing.objects.create(care_home=self.home_a, name="Rose Wing")
        self.wing_b = Wing.objects.create(care_home=self.home_b, name="Oak Wing")

    def test_list_only_returns_own_care_home(self):
        resp = self.client_a.get("/api/v1/staff/wings/")
        self.assertEqual(resp.status_code, status.HTTP_200_OK)
        ids = {w["id"] for w in resp.data["results"]}
        self.assertIn(self.wing_a.id, ids)
        self.assertNotIn(self.wing_b.id, ids)


class UserManagementPermissionTests(TenantIsolationTestCase):
    """A carer must not be able to create or manage staff accounts."""

    def test_carer_cannot_create_users(self):
        resp = self.client_a.post("/api/v1/auth/users/create/", {
            "username": "new_carer", "password": "testpass123",
            "first_name": "New", "last_name": "Carer", "role": "carer",
        })
        self.assertEqual(resp.status_code, status.HTTP_403_FORBIDDEN)

    def test_manager_can_create_users_scoped_to_own_care_home(self):
        resp = self.client_manager_a.post("/api/v1/auth/users/create/", {
            "username": "new_carer", "password": "testpass123",
            "first_name": "New", "last_name": "Carer", "role": "carer",
        })
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED)

    def test_user_list_only_returns_own_care_home(self):
        resp = self.client_a.get("/api/v1/auth/users/")
        self.assertEqual(resp.status_code, status.HTTP_200_OK)
        usernames = {u["username"] for u in resp.data["results"]}
        self.assertIn("carer_a", usernames)
        self.assertNotIn("carer_b", usernames)


import os
import re
from io import StringIO
from pathlib import Path
from unittest.mock import patch

from django.core.management import call_command
from django.core.management.base import CommandError
from django.test import TestCase, override_settings

from apps.authentication.models import User


class SeedCommandSafetyTests(TestCase):
    """The seed creates demo accounts, so it must never run on production by accident."""

    @override_settings(DEBUG=False)
    def test_refuses_when_debug_is_off(self):
        with self.assertRaisesMessage(CommandError, "Refusing to seed"):
            call_command("seed", stdout=StringIO())
        self.assertFalse(User.objects.filter(username="admin").exists())

    @override_settings(DEBUG=False)
    def test_production_flag_still_needs_a_strong_password(self):
        with patch.dict(os.environ, {"SEED_PASSWORD": "short"}):
            with self.assertRaisesMessage(CommandError, "SEED_PASSWORD"):
                call_command("seed", "--allow-production", stdout=StringIO())

    @override_settings(DEBUG=True)
    def test_generated_password_is_used_and_shown_once(self):
        out = StringIO()
        with patch.dict(os.environ, {}, clear=False):
            os.environ.pop("SEED_PASSWORD", None)
            call_command("seed", stdout=out)
        shown = re.search(r"not shown again\): (\S+)", out.getvalue()).group(1)
        self.assertGreaterEqual(len(shown), 12)
        self.assertTrue(User.objects.get(username="admin").check_password(shown))
        self.assertFalse(User.objects.filter(username="faithwaithera").exists())

    def test_no_password_literals_in_source(self):
        src = (Path(__file__).parent / "management/commands/seed.py").read_text()
        self.assertNotRegex(src, r'set_password\(\s*["\']')
