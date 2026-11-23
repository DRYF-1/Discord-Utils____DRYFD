'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  buildDiscordBannerUrl,
  decodeSnowflake,
  formatDiscordAccentColor,
} from '@discord-utils/shared';
import { CheckGlyph, CopyGlyph } from '@/components/icons/nav-icons';
import { useDashboardAuth } from './dashboard-auth-context';
import { UserAvatar } from './user-avatar';

function formatMemberSince(isoTimestamp: string): string {
  const parsed = new Date(isoTimestamp);
  if (Number.isNaN(parsed.getTime())) {
    return isoTimestamp;
  }
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

export function OverviewWorkspace() {
  const { user } = useDashboardAuth();
  const [bannerFailedUrl, setBannerFailedUrl] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const bannerUrl = buildDiscordBannerUrl(user.discordId, user.banner);
  const showBannerImage = Boolean(bannerUrl && bannerFailedUrl !== bannerUrl);
  const accentHex = formatDiscordAccentColor(user.accentColor);

  const decodedAccount = decodeSnowflake(user.discordId);
  const memberSince = formatMemberSince(decodedAccount.isoTimestamp);

  async function handleCopyDiscordId(): Promise<void> {
    try {
      await navigator.clipboard.writeText(user.discordId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 1500);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  }

  return (
    <div className="du-fade-in space-y-6">
      <header>
        <h1 className="text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">Overview</h1>
      </header>

      <section
        aria-label="Discord profile"
        className="max-w-2xl overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121318]"
      >
        <div
          className="relative h-40 w-full overflow-hidden sm:h-48"
          style={{
            backgroundColor: accentHex ?? '#20222f',
          }}
        >
          {showBannerImage && bannerUrl ? (
            <Image
              src={bannerUrl}
              alt={`${user.displayName} Discord profile banner`}
              fill
              unoptimized
              priority
              onError={() => setBannerFailedUrl(bannerUrl)}
              className="object-cover"
            />
          ) : (
            <div
              aria-hidden="true"
              className="h-full w-full"
              style={{
                background: accentHex
                  ? `linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.18) 100%)`
                  : 'linear-gradient(135deg, #232533 0%, #191a24 100%)',
              }}
            />
          )}
        </div>

        <div className="px-6 pb-6 sm:px-7 sm:pb-7">
          <div className="relative -mt-12 flex items-end justify-between gap-4 sm:-mt-14">
            <div className="rounded-full bg-[#121318] p-[6px]">
              <UserAvatar user={user} size={92} />
            </div>
          </div>

          <div className="mt-3.5 space-y-1">
            <h2 className="truncate text-xl font-semibold tracking-[-0.025em] text-white sm:text-2xl">
              {user.displayName}
            </h2>
            <p className="truncate font-mono text-sm text-[#867e8e]">@{user.username}</p>
          </div>

          <div className="mt-6 grid gap-4 border-t border-white/[0.07] pt-5 sm:grid-cols-2">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#757082]">
                Member Since
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#e4e0ed]">{memberSince}</p>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#757082]">
                Discord ID
              </p>
              <div className="mt-1 flex items-center gap-2">
                <span className="truncate font-mono text-sm text-[#e4e0ed]">{user.discordId}</span>
                <button
                  type="button"
                  onClick={() => void handleCopyDiscordId()}
                  aria-label="Copy Discord ID"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-white/[0.09] bg-[#1a1b22] px-2 py-0.5 font-mono text-[11px] text-[#c5c0d2] transition-colors hover:border-white/20 hover:text-white active:scale-[0.97]"
                >
                  {copiedId ? (
                    <>
                      <CheckGlyph className="h-3 w-3 text-[#22ff73]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyGlyph className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
