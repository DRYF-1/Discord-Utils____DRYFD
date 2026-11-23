'use client';

import { useState } from 'react';
import { DiscordMark } from '@/components/icons/ui-icons';
import type { LoginFlowState } from './login-config';
import { ConnectedCard, ConsentCard, OAuthStagePreview } from './oauth-stage-preview';

export function DiscordLoginWorkbench() {
  const [flowState, setFlowState] = useState<LoginFlowState>('idle');

  return (
    <div className="du-frame-ticks mx-auto flex w-full max-w-[90rem] flex-1 flex-col border-x border-[#3b3440] lg:grid lg:grid-cols-2">
      <section
        aria-labelledby="login-heading"
        className="du-fade-in flex flex-1 flex-col justify-center px-6 py-12 sm:px-12 lg:border-r lg:border-[#3b3440] lg:px-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-md space-y-8 lg:mx-0">
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#867e8e]">
              DISCORD UTILS
            </p>
            <h1
              id="login-heading"
              className="text-4xl font-medium leading-[1.06] tracking-[-0.045em] text-white sm:text-5xl lg:text-[3.5rem]"
              style={{ textWrap: 'balance' }}
            >
              Sign in with Discord.
            </h1>
            <p className="text-base leading-relaxed text-[#867e8e] sm:text-lg">
              Connect your Discord account to access your utilities and saved preferences in one
              place.
            </p>
          </div>

          <div className="space-y-3 pt-1">
            <button
              type="button"
              onClick={() => setFlowState('authorizing')}
              disabled={flowState === 'authorizing'}
              className="du-primary-button w-full sm:w-auto"
            >
              <DiscordMark className="h-4 w-5 text-[#7d88ff]" />
              <span>
                {flowState === 'authorizing'
                  ? 'Waiting for confirmation...'
                  : flowState === 'authenticated'
                    ? 'Switch Discord account'
                    : 'Continue with Discord'}
              </span>
            </button>
            <p className="text-xs text-[#867e8e]">
              Fast, password-free sign-in using your Discord account.
            </p>
          </div>

          {flowState !== 'idle' ? (
            <div className="du-fade-in overflow-hidden rounded-xl border border-[#3b3440] bg-[#111111] lg:hidden">
              {flowState === 'authorizing' ? (
                <ConsentCard
                  onApprove={() => setFlowState('authenticated')}
                  onCancel={() => setFlowState('idle')}
                />
              ) : (
                <ConnectedCard onSignOut={() => setFlowState('idle')} />
              )}
            </div>
          ) : null}
        </div>
      </section>

      <section aria-label="Discord brand stage" className="hidden lg:flex lg:flex-col">
        <OAuthStagePreview
          flowState={flowState}
          onApprove={() => setFlowState('authenticated')}
          onCancel={() => setFlowState('idle')}
          onSignOut={() => setFlowState('idle')}
        />
      </section>
    </div>
  );
}
