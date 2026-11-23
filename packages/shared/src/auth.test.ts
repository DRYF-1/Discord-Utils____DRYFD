import { describe, expect, it } from 'vitest';
import {
  AuthMeResponseSchema,
  buildDiscordAvatarPngUrl,
  buildDiscordAvatarUrl,
  buildDiscordBannerUrl,
  DISCORD_AVATAR_4K_SIZE,
  formatDiscordAccentColor,
  LogoutResponseSchema,
  SessionStatusSchema,
} from './auth';

describe('shared auth contracts', () => {
  it('builds static and animated custom Discord avatar URLs', () => {
    expect(buildDiscordAvatarUrl('175928847299117063', 'abcdef123456')).toBe(
      'https://cdn.discordapp.com/avatars/175928847299117063/abcdef123456.png?size=128',
    );
    expect(buildDiscordAvatarUrl('175928847299117063', 'a_abcdef123456')).toBe(
      'https://cdn.discordapp.com/avatars/175928847299117063/a_abcdef123456.gif?size=128',
    );
  });

  it('builds 4K PNG Discord avatar URLs for static, animated, and default avatars', () => {
    expect(DISCORD_AVATAR_4K_SIZE).toBe(4096);
    expect(buildDiscordAvatarPngUrl('175928847299117063', 'abcdef123456')).toBe(
      'https://cdn.discordapp.com/avatars/175928847299117063/abcdef123456.png?size=4096',
    );
    expect(buildDiscordAvatarPngUrl('175928847299117063', 'a_abcdef123456')).toBe(
      'https://cdn.discordapp.com/avatars/175928847299117063/a_abcdef123456.png?size=4096',
    );
    expect(
      buildDiscordAvatarPngUrl(
        '175928847299117063',
        null,
        'https://cdn.discordapp.com/embed/avatars/4.png',
      ),
    ).toBe('https://cdn.discordapp.com/embed/avatars/4.png');

    const expectedIndex = Number((BigInt('175928847299117063') >> 22n) % 6n);
    expect(buildDiscordAvatarPngUrl('175928847299117063', null)).toBe(
      `https://cdn.discordapp.com/embed/avatars/${expectedIndex}.png`,
    );
  });

  it('builds Discord banner URLs and formats accent colors', () => {
    expect(buildDiscordBannerUrl('175928847299117063', 'banner123')).toBe(
      'https://cdn.discordapp.com/banners/175928847299117063/banner123.png?size=4096',
    );
    expect(buildDiscordBannerUrl('175928847299117063', 'a_banner123')).toBe(
      'https://cdn.discordapp.com/banners/175928847299117063/a_banner123.gif?size=4096',
    );
    expect(buildDiscordBannerUrl('175928847299117063', null)).toBeNull();

    expect(formatDiscordAccentColor(0x5865f2)).toBe('#5865f2');
    expect(formatDiscordAccentColor(0x00000f)).toBe('#00000f');
    expect(formatDiscordAccentColor(null)).toBeNull();
    expect(formatDiscordAccentColor(-1)).toBeNull();
    expect(formatDiscordAccentColor(0x1000000)).toBeNull();
  });

  it('builds default Discord avatar URLs for modern and legacy discriminators', () => {
    const expectedIndex = Number((BigInt('175928847299117063') >> 22n) % 6n);
    expect(buildDiscordAvatarUrl('175928847299117063', null, '0')).toBe(
      `https://cdn.discordapp.com/embed/avatars/${expectedIndex}.png`,
    );
    expect(buildDiscordAvatarUrl('175928847299117063', null, '1234')).toBe(
      'https://cdn.discordapp.com/embed/avatars/4.png',
    );
  });

  it('validates AuthMeResponse and LogoutResponse payloads', () => {
    const parsedMe = AuthMeResponseSchema.parse({
      authenticated: true,
      user: {
        id: '6741f254f7a1b43b8c000001',
        discordId: '175928847299117063',
        username: 'devon',
        globalName: 'Devon',
        displayName: 'Devon',
        avatar: null,
        avatarUrl: 'https://cdn.discordapp.com/embed/avatars/0.png',
        firstLoginAt: '2026-11-23T04:00:00.000Z',
        lastLoginAt: '2026-11-23T04:30:00.000Z',
      },
      session: {
        sessionId: '7f0f5c4e-95cc-4d1c-823c-09a75f0c14b2',
        isActive: true,
        status: 'active',
        firstLoginAt: '2026-11-23T04:30:00.000Z',
        lastActiveAt: '2026-11-23T04:35:00.000Z',
        expiresAt: '2026-11-30T04:30:00.000Z',
      },
    });

    expect(parsedMe.user.displayName).toBe('Devon');
    expect(SessionStatusSchema.safeParse('logged_out').success).toBe(true);
    expect(SessionStatusSchema.safeParse('deleted').success).toBe(false);

    const parsedLogout = LogoutResponseSchema.parse({
      success: true,
      loggedOutAt: '2026-11-23T04:40:00.000Z',
    });
    expect(parsedLogout.success).toBe(true);
  });
});
