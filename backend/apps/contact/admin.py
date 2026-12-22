from django.contrib import admin

from .models import ContactMessage


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ["created_at", "subject", "name", "email", "company", "emailed", "handled"]
    list_filter = ["subject", "handled", "emailed"]
    list_editable = ["handled"]
    search_fields = ["name", "email", "company", "message"]
    readonly_fields = ["name", "email", "company", "subject", "message", "emailed", "created_at"]
