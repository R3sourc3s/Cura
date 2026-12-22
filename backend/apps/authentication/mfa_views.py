"""API endpoints for two-step login. The flow is described in mfa.py."""
import logging

from rest_framework import permissions, response, status, views
from rest_framework.generics import get_object_or_404
from rest_framework.throttling import AnonRateThrottle

from . import mfa
from .models import User
from .permissions import require
from .serializers import tokens_for

logger = logging.getLogger("cura.security")


class MFARateThrottle(AnonRateThrottle):
    scope = "auth_mfa"


def _error(exc: mfa.MFAError, code=status.HTTP_400_BAD_REQUEST):
    return response.Response({"detail": str(exc)}, status=code)


def _signing_in_user(request, purposes):
    """
    The user for an enrolment step: the signed-in user if there is one, otherwise the
    holder of an mfa_token from the first sign-in step. Returns (user, via_token).
    """
    if request.user and request.user.is_authenticated:
        return request.user, False
    user, _ = mfa.read_token(request.data.get("mfa_token", ""), purposes)
    return user, True


class MFAStatusView(views.APIView):
    def get(self, request):
        user = request.user
        return response.Response({
            "enabled": mfa.is_enabled(user),
            "required": mfa.is_required(user),
            "recovery_codes_remaining": mfa.recovery_codes_remaining(user),
        })


class MFAVerifyView(views.APIView):
    """Second sign-in step: exchange an mfa_token and a code for session tokens."""
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    throttle_classes = [MFARateThrottle]

    def post(self, request):
        try:
            user, _ = mfa.read_token(request.data.get("mfa_token", ""), (mfa.PURPOSE_VERIFY,))
            mfa.verify(user, request.data.get("code", ""))
        except mfa.MFAError as exc:
            return _error(exc, status.HTTP_401_UNAUTHORIZED)
        logger.info("mfa.verify.success user=%s", user.pk)
        return response.Response(tokens_for(user))


class MFASetupView(views.APIView):
    """Start enrolment: returns the secret and a QR code for an authenticator app."""
    permission_classes = [permissions.AllowAny]
    throttle_classes = [MFARateThrottle]

    def post(self, request):
        try:
            user, _ = _signing_in_user(request, (mfa.PURPOSE_SETUP,))
            return response.Response(mfa.start_setup(user))
        except mfa.MFAError as exc:
            return _error(exc)


class MFAConfirmView(views.APIView):
    """Finish enrolment with a code from the app. Returns recovery codes, plus session tokens mid-sign-in."""
    permission_classes = [permissions.AllowAny]
    throttle_classes = [MFARateThrottle]

    def post(self, request):
        try:
            user, via_token = _signing_in_user(request, (mfa.PURPOSE_SETUP,))
            codes = mfa.confirm_setup(user, request.data.get("code", ""))
        except mfa.MFAError as exc:
            return _error(exc)
        logger.info("mfa.enabled user=%s", user.pk)
        body = {"recovery_codes": codes}
        if via_token:
            body.update(tokens_for(user))
        return response.Response(body)


class MFARecoveryCodesView(views.APIView):
    """Replace all recovery codes. Needs a current code so a stolen session alone can't do it."""
    throttle_classes = [MFARateThrottle]

    def post(self, request):
        try:
            mfa.verify(request.user, request.data.get("code", ""))
        except mfa.MFAError as exc:
            return _error(exc)
        logger.info("mfa.recovery_codes.regenerated user=%s", request.user.pk)
        return response.Response({"recovery_codes": mfa.regenerate_recovery_codes(request.user)})


class MFADisableView(views.APIView):
    """Turn two-step login off. Needs the password and a current code, and isn't allowed for required roles."""
    throttle_classes = [MFARateThrottle]

    def post(self, request):
        user = request.user
        if mfa.is_required(user):
            return response.Response(
                {"detail": "Two-step login is required for your role and can't be turned off."},
                status=status.HTTP_403_FORBIDDEN,
            )
        if not user.check_password(request.data.get("password", "")):
            return response.Response({"detail": "Password is incorrect."}, status=status.HTTP_400_BAD_REQUEST)
        try:
            mfa.verify(user, request.data.get("code", ""))
        except mfa.MFAError as exc:
            return _error(exc)
        mfa.disable(user)
        logger.info("mfa.disabled user=%s", user.pk)
        return response.Response({"detail": "Two-step login is off."})


class MFAAdminResetView(views.APIView):
    """
    For a staff member who has lost their phone and their recovery codes: removes their
    authenticator so they set it up again at next sign-in. Same care home only, never yourself.
    """

    def get_permissions(self):
        return [require("staff.manage")]

    def post(self, request, pk):
        target = get_object_or_404(User, pk=pk, care_home=request.user.care_home)
        if target.pk == request.user.pk:
            return response.Response(
                {"detail": "Ask another administrator to reset your own two-step login."},
                status=status.HTTP_403_FORBIDDEN,
            )
        mfa.disable(target)
        logger.warning("mfa.reset_by_admin user=%s by=%s", target.pk, request.user.pk)
        return response.Response({"detail": f"Two-step login reset for {target.get_full_name() or target.username}."})
