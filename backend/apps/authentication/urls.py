from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    LoginView, MeView, UserListView,
    AdminCreateUserView, UserDetailView, FamilyResidentView,
    PasswordResetRequestView, PasswordResetConfirmView, ChangePasswordView,
)
from .mfa_views import (
    MFAStatusView, MFAVerifyView, MFASetupView, MFAConfirmView,
    MFARecoveryCodesView, MFADisableView, MFAAdminResetView,
)

urlpatterns = [
    path("login/", LoginView.as_view(), name="auth-login"),
    path("refresh/", TokenRefreshView.as_view(), name="auth-refresh"),
    path("me/", MeView.as_view(), name="auth-me"),
    path("change-password/", ChangePasswordView.as_view(), name="auth-change-password"),
    path("users/", UserListView.as_view(), name="auth-users"),
    path("users/create/", AdminCreateUserView.as_view(), name="auth-users-create"),
    path("users/<int:pk>/", UserDetailView.as_view(), name="auth-user-detail"),
    path("users/<int:pk>/mfa/reset/", MFAAdminResetView.as_view(), name="auth-user-mfa-reset"),
    path("mfa/", MFAStatusView.as_view(), name="auth-mfa-status"),
    path("mfa/verify/", MFAVerifyView.as_view(), name="auth-mfa-verify"),
    path("mfa/setup/", MFASetupView.as_view(), name="auth-mfa-setup"),
    path("mfa/confirm/", MFAConfirmView.as_view(), name="auth-mfa-confirm"),
    path("mfa/recovery-codes/", MFARecoveryCodesView.as_view(), name="auth-mfa-recovery-codes"),
    path("mfa/disable/", MFADisableView.as_view(), name="auth-mfa-disable"),
    path("family/resident/", FamilyResidentView.as_view(), name="family-resident"),
    path("password-reset/", PasswordResetRequestView.as_view(), name="auth-password-reset"),
    path("password-reset/confirm/", PasswordResetConfirmView.as_view(), name="auth-password-reset-confirm"),
]
