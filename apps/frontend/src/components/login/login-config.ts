import type { AuthErrorCode } from '@discord-utils/shared';

export type LoginFlowState = 'idle' | 'confirming' | 'redirecting';

export const AUTH_ERROR_MESSAGES: Record<AuthErrorCode, string> = {
  access_denied: 'Discord sign-in was cancelled. Click Continue with Discord to try again.',
  invalid_state: 'Your sign-in request expired or could not be verified. Please try again.',
  oauth_not_configured:
    'Discord OAuth is not configured on the backend yet. Add DISCORD_CLIENT_ID and DISCORD_CLIENT_SECRET in apps/backend/.env.',
  oauth_failed: 'We could not finish signing you in with Discord. Please try again in a moment.',
  session_expired: 'Your session expired. Sign in again with Discord to continue.',
};
