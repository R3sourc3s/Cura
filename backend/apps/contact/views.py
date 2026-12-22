import logging

from django.conf import settings
from django.core.mail import EmailMessage
from rest_framework import permissions, response, status, views
from rest_framework.throttling import ScopedRateThrottle

from .models import ContactMessage
from .serializers import ContactMessageSerializer

logger = logging.getLogger(__name__)


class ContactMessageView(views.APIView):
    """Public contact form. Saves the message, then emails CONTACT_EMAIL."""

    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "contact"

    def post(self, request):
        serializer = ContactMessageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = dict(serializer.validated_data)
        if data.pop("website", ""):
            # Honeypot filled: answer as if it worked so the bot learns nothing.
            return response.Response({"detail": "Thanks, your message has been sent."}, status=status.HTTP_201_CREATED)

        msg = ContactMessage.objects.create(**data)
        try:
            EmailMessage(
                subject=f"[Website] {msg.subject} from {msg.name}",
                body=(
                    f"From: {msg.name} <{msg.email}>\n"
                    f"Company: {msg.company or '-'}\n"
                    f"Subject: {msg.subject}\n\n{msg.message}\n"
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                to=[settings.CONTACT_EMAIL],
                reply_to=[msg.email],
            ).send(fail_silently=False)
            msg.emailed = True
            msg.save(update_fields=["emailed"])
        except Exception:
            # Still saved, so it can be read in the admin; don't fail the sender.
            logger.exception("Failed to email contact message %s", msg.pk)

        return response.Response({"detail": "Thanks, your message has been sent."}, status=status.HTTP_201_CREATED)
