from unittest.mock import patch

from django.core import mail
from django.core.cache import cache
from django.test import override_settings
from rest_framework import status
from rest_framework.test import APITestCase
from rest_framework.throttling import ScopedRateThrottle

from .models import ContactMessage

URL = "/api/v1/contact/"
VALID = {
    "name": "Jo Bloggs", "email": "jo@example.com", "company": "Oak House",
    "subject": "Sales enquiry", "message": "We'd like a demo for our 40-bed home.",
}


@override_settings(CONTACT_EMAIL="inbox@example.com", EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend")
class ContactMessageTests(APITestCase):
    def setUp(self):
        cache.clear()

    def test_saves_and_emails_with_reply_to_sender(self):
        resp = self.client.post(URL, VALID, format="json")
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED)
        msg = ContactMessage.objects.get()
        self.assertTrue(msg.emailed)
        self.assertEqual(len(mail.outbox), 1)
        self.assertEqual(mail.outbox[0].to, ["inbox@example.com"])
        self.assertEqual(mail.outbox[0].reply_to, ["jo@example.com"])
        self.assertIn("40-bed home", mail.outbox[0].body)

    def test_empty_honeypot_from_real_browser_is_saved(self):
        # The form always sends the hidden field, empty for people.
        resp = self.client.post(URL, {**VALID, "website": ""}, format="json")
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED)
        self.assertEqual(ContactMessage.objects.count(), 1)

    def test_needs_no_login(self):
        self.client.credentials()
        self.assertEqual(self.client.post(URL, VALID, format="json").status_code, status.HTTP_201_CREATED)

    def test_rejects_missing_fields_and_bad_email(self):
        resp = self.client.post(URL, {**VALID, "email": "not-an-email", "message": " "}, format="json")
        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("email", resp.data)
        self.assertIn("message", resp.data)
        self.assertFalse(ContactMessage.objects.exists())

    def test_honeypot_is_silently_dropped(self):
        resp = self.client.post(URL, {**VALID, "website": "http://spam.example"}, format="json")
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED)
        self.assertFalse(ContactMessage.objects.exists())
        self.assertEqual(len(mail.outbox), 0)

    @override_settings(EMAIL_BACKEND="apps.contact.tests.BrokenBackend")
    def test_kept_when_email_fails(self):
        resp = self.client.post(URL, VALID, format="json")
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED)
        self.assertFalse(ContactMessage.objects.get().emailed)

    # DRF reads throttle rates once at import, so patch the class rather than settings.
    @patch.object(ScopedRateThrottle, "THROTTLE_RATES", {**ScopedRateThrottle.THROTTLE_RATES, "contact": "3/hour"})
    def test_rate_limited(self):
        codes = [self.client.post(URL, VALID, format="json").status_code for _ in range(4)]
        self.assertEqual(codes[:3], [201] * 3)
        self.assertEqual(codes[3], status.HTTP_429_TOO_MANY_REQUESTS)


class BrokenBackend:
    def __init__(self, *args, **kwargs):
        pass

    def send_messages(self, messages):
        raise ConnectionRefusedError("mail server down")
