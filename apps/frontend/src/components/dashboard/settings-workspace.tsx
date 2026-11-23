'use client';

import { buildDiscordAvatarPngUrl, decodeSnowflake } from '@discord-utils/shared';
import { ArrowUpRightIcon } from '@/components/icons/ui-icons';
import { LogOutGlyph } from '@/components/icons/nav-icons';
import { formatUtcTimestamp } from '@/lib/timestamp-utils';
import { useDashboardAuth } from './dashboard-auth-context';
import { UserAvatar } from './user-avatar';

export function SettingsWorkspace() {
  const { user, session, logout, isLoggingOut, logoutError } = useDashboardAuth();
  const avatar4kUrl = buildDiscordAvatarPngUrl(user.discordId, user.avatar, user.avatarUrl);
  const decodedAccount = decodeSnowflake(user.discordId);

  return (
    <div className="du-fade-in space-y-6">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">Settings</h1>
        <p className="text-sm text-[#867e8e]">
          Manage your connected Discord profile and active workspace session.
        </p>
      </header>

      <section className="rounded-xl border border-white/[0.08] bg-[#121318] p-6">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <UserAvatar user={user} size={72} />
            <div className="space-y-1">
              <h2 className="text-lg font-medium text-white">{user.displayName}</h2>
              <p className="font-mono text-xs text-[#867e8e]">@{user.username}</p>
              <p className="font-mono text-[11px] text-[#757082]">
                4K PNG avatar ({user.avatar ? '4096 x 4096' : 'Default Discord PNG'})
              </p>
            </div>
          </div>

          <a
            href={avatar4kUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#1a1b22] px-3.5 py-2 text-xs font-medium text-[#e4e0ed] transition-colors hover:border-white/25 hover:text-white active:scale-[0.98]"
          >
            <span>Open 4K PNG</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5 text-[#867e8e]" />
          </a>
        </div>

        <dl className="mt-6 grid gap-4 border-t border-white/[0.07] pt-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-[#867e8e]">Discord ID</dt>
            <dd className="mt-1 font-mono text-sm text-white">{user.discordId}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#867e8e]">Discord account created</dt>
            <dd className="mt-1 text-sm text-white">
              {formatUtcTimestamp(decodedAccount.isoTimestamp)} UTC
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#867e8e]">First sign-in</dt>
            <dd className="mt-1 text-sm text-white">{formatUtcTimestamp(user.firstLoginAt)} UTC</dd>
          </div>
          <div>
            <dt className="text-xs text-[#867e8e]">Session expires</dt>
            <dd className="mt-1 text-sm text-white">{formatUtcTimestamp(session.expiresAt)} UTC</dd>
          </div>
        </dl>
      </section>

      <section className="rounded-xl border border-white/[0.08] bg-[#121318] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-medium text-white">Current session</h2>
            <p className="text-xs text-[#867e8e]">
              Signing out ends this browser session while keeping your Discord account untouched.
            </p>
          </div>

          <button
            type="button"
            disabled={isLoggingOut}
            onClick={() => void logout()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-sm font-medium text-rose-200 transition-colors hover:border-rose-400/50 hover:bg-rose-500/15 active:scale-[0.98] disabled:cursor-wait disabled:opacity-60"
          >
            <LogOutGlyph className="h-4 w-4" />
            <span>{isLoggingOut ? 'Logging out...' : 'Log out'}</span>
          </button>
        </div>

        {logoutError ? (
          <p role="alert" className="mt-3 text-xs text-rose-300">
            {logoutError}
          </p>
        ) : null}
      </section>
    </div>
  );
}
