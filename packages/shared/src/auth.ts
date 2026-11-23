import { z } from 'zod';
import { SnowflakeIdSchema } from './snowflake';

export const SessionStatusSchema = z.enum(['active', 'logged_out', 'expired', 'revoked']);
export type SessionStatus = z.infer<typeof SessionStatusSchema>;

export const AuthErrorCodeSchema = z.enum([
  'access_denied',
  'invalid_state',
  'oauth_not_configured',
  'oauth_failed',
  'session_expired',
]);
export type AuthErrorCode = z.infer<typeof AuthErrorCodeSchema>;

export const AuthUserSchema = z.object({
  id: z.string().min(1),
  discordId: SnowflakeIdSchema,
  username: z.string().min(1),
  globalName: z.string().nullable(),
  displayName: z.string().min(1),
  avatar: z.string().nullable(),
  avatarUrl: z.string().url(),
  firstLoginAt: z.string(),
  lastLoginAt: z.string(),
});
export type AuthUser = z.infer<typeof AuthUserSchema>;

export const AuthSessionSummarySchema = z.object({
  sessionId: z.string().min(1),
  isActive: z.boolean(),
  status: SessionStatusSchema,
  firstLoginAt: z.string(),
  lastActiveAt: z.string(),
  expiresAt: z.string(),
});
export type AuthSessionSummary = z.infer<typeof AuthSessionSummarySchema>;

export const AuthMeResponseSchema = z.object({
  authenticated: z.literal(true),
  user: AuthUserSchema,
  session: AuthSessionSummarySchema,
});
export type AuthMeResponse = z.infer<typeof AuthMeResponseSchema>;

export const LogoutResponseSchema = z.object({
  success: z.literal(true),
  loggedOutAt: z.string(),
});
export type LogoutResponse = z.infer<typeof LogoutResponseSchema>;

/**
 * Resolves a Discord CDN avatar URL (custom or default) from user identity fields.
 */
export function buildDiscordAvatarUrl(
  discordId: string,
  avatarHash: string | null | undefined,
  discriminator?: string | null,
): string {
  const normalizedId = SnowflakeIdSchema.parse(discordId);

  if (avatarHash && avatarHash.trim().length > 0) {
    const ext = avatarHash.startsWith('a_') ? 'gif' : 'png';
    return `https://cdn.discordapp.com/avatars/${normalizedId}/${avatarHash}.${ext}?size=128`;
  }

  if (discriminator && discriminator !== '0' && /^\d+$/.test(discriminator)) {
    const legacyIndex = Number(discriminator) % 5;
    return `https://cdn.discordapp.com/embed/avatars/${legacyIndex}.png`;
  }

  const defaultIndex = Number((BigInt(normalizedId) >> 22n) % 6n);
  return `https://cdn.discordapp.com/embed/avatars/${defaultIndex}.png`;
}
