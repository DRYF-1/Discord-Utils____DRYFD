'use client';

import Link from 'next/link';
import { DiscordMark } from '@/components/icons/ui-icons';
import { PREVIEW_USER, type LoginFlowState } from './login-config';

interface OAuthStagePreviewProps {
  flowState: LoginFlowState;
  onApprove: () => void;
  onCancel: () => void;
  onSignOut: () => void;
}

export function OAuthStagePreview({
  flowState,
  onApprove,
  onCancel,
  onSignOut,
}: OAuthStagePreviewProps) {
  return (
    <div className="du-ray-stage flex flex-1 items-center justify-center p-10 lg:p-14">
      {flowState === 'idle' ? (
        <DiscordEmblemStage />
      ) : (
        <div className="du-stage-window du-fade-in relative z-10 w-full max-w-md overflow-hidden rounded-xl">
          {flowState === 'authorizing' ? (
            <ConsentCard onApprove={onApprove} onCancel={onCancel} />
          ) : (
            <ConnectedCard onSignOut={onSignOut} />
          )}
        </div>
      )}
    </div>
  );
}

function DiscordEmblemStage() {
  return (
    <div className="relative z-10 flex items-center justify-center" aria-hidden="true">
      <div className="pointer-events-none absolute h-56 w-56 rounded-[44px] border border-white/[0.08]" />
      <div className="pointer-events-none absolute h-40 w-40 rounded-[34px] border border-white/[0.12]" />
      <div className="flex h-32 w-32 items-center justify-center rounded-[26px] border border-white/20 bg-[#111111]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_24px_64px_rgba(10,4,28,0.65)] backdrop-blur-xl">
        <DiscordMark className="h-12 w-14 text-white drop-shadow-[0_0_20px_rgba(179,154,255,0.45)]" />
      </div>
    </div>
  );
}

interface ConsentCardProps {
  onApprove: () => void;
  onCancel: () => void;
}

export function ConsentCard({ onApprove, onCancel }: ConsentCardProps) {
  return (
    <div className="space-y-6 p-6" aria-live="polite">
      <div className="flex items-center gap-3.5">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#5865f2]/20">
          <DiscordMark className="h-5 w-6 text-[#7d88ff]" />
        </span>
        <div>
          <p className="text-base font-medium text-white">Connect with Discord</p>
          <p className="text-xs text-[#867e8e]">One-step account sign-in</p>
        </div>
      </div>

      <p className="rounded-lg border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-[#d4d0dc]">
        Discord-Utils will access your public display name and avatar so your workspace feels like
        yours.
      </p>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onApprove}
          className="flex-1 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-[#16171d] transition hover:bg-[#e5e4e7] active:scale-[0.98]"
        >
          Continue
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-[#3b3440] px-4 py-2.5 text-sm font-medium text-white transition hover:border-white/50 active:scale-[0.98]"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export function ConnectedCard({ onSignOut }: { onSignOut: () => void }) {
  return (
    <div className="space-y-6 p-6" aria-live="polite">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#16171d] font-mono text-sm font-semibold text-white">
            {PREVIEW_USER.initials}
          </span>
          <div>
            <p className="text-base font-medium text-white">{PREVIEW_USER.displayName}</p>
            <p className="text-xs text-[#867e8e]">
              {PREVIEW_USER.handle} | Joined {PREVIEW_USER.memberSince}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#22ff73]/10 px-2.5 py-1 font-mono text-[11px] text-[#22ff73]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#22ff73]" />
          Connected
        </span>
      </div>

      <p className="text-sm leading-relaxed text-[#867e8e]">
        You are signed in with your preview profile. Head to the main page to try the tools.
      </p>

      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="flex-1 rounded-lg bg-white px-4 py-2.5 text-center text-sm font-medium text-[#16171d] transition hover:bg-[#e5e4e7] active:scale-[0.98]"
        >
          Open Discord-Utils
        </Link>
        <button
          type="button"
          onClick={onSignOut}
          className="rounded-lg border border-[#3b3440] px-4 py-2.5 text-sm font-medium text-white transition hover:border-white/50 active:scale-[0.98]"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}
