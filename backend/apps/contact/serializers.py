from rest_framework import serializers

from .models import ContactMessage


class ContactMessageSerializer(serializers.ModelSerializer):
    # Hidden field people never see; bots that fill every field give themselves away.
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    class Meta:
        model = ContactMessage
        fields = ["name", "email", "company", "subject", "message", "website"]

    def validate_name(self, value):
        if not value.strip():
            raise serializers.ValidationError("Please enter your name.")
        return value.strip()

    def validate_message(self, value):
        if len(value.strip()) < 2:
            raise serializers.ValidationError("Please enter a message.")
        return value.strip()
