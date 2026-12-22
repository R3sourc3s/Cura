from django.db import models


class ContactMessage(models.Model):
    """A message sent through the public website's contact form.

    Stored as well as emailed, so a message is never lost if email isn't
    configured or the mail server is down. Read them in the Django admin.
    """

    class Subject(models.TextChoices):
        SALES = "Sales enquiry", "Sales enquiry"
        SUPPORT = "Technical support", "Technical support"
        BILLING = "Billing", "Billing"
        PRESS = "Press", "Press"
        PARTNERSHIP = "Partnership", "Partnership"
        OTHER = "Other", "Other"

    name = models.CharField(max_length=200)
    email = models.EmailField()
    company = models.CharField(max_length=200, blank=True)
    subject = models.CharField(max_length=40, choices=Subject.choices, default=Subject.OTHER)
    message = models.TextField(max_length=5000)
    emailed = models.BooleanField(default=False, help_text="Whether the notification email was sent.")
    handled = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.subject} from {self.name} <{self.email}>"
