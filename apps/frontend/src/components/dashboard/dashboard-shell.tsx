'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { AuthMeResponse } from '@discord-utils/shared';
import { fetchCurrentUser, logoutCurrentSession } from '@/lib/api-client';

type DashboardState =
  | { status: 'loading' }
  | { status: 'ready'; data: AuthMeResponse }
  | { status: 'error'; message: string };

export function DashboardShell() {
  const router = useRouter();
  const [state, setState] = useState<DashboardState>({ status: 'loading' });
  const [reloadKey, setReloadKey] = useState(0);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    void fetchCurrentUser(controller.signal)
      .then((result) => {
        if (!result) {
          router.replace('/login');
          return;
        }
        setState({ status: 'ready', data: result });
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
        setState({
          status: 'error',
          message:
            'Could not connect to the backend service to verify your session. Make sure the API server is running and try again.',
        });
      });

    return () => {
      controller.abort();
    };
  }, [reloadKey, router]);

  const handleRetry = () => {
    setState({ status: 'loading' });
    setReloadKey((current) => current + 1);
  };

  const handleLogout = async () => {
    setLogoutError(null);
    setIsLoggingOut(true);

    try {
      await logoutCurrentSession();
      router.replace('/login');
    } catch {
      setIsLoggingOut(false);
      setLogoutError('Could not complete sign out. Please try again.');
    }
  };

  if (state.status === 'loading') {
    return (
      <div className="du-frame-ticks mx-auto flex w-full max-w-[90rem] flex-1 items-center justify-center border-x border-[#3b3440] px-6 py-16">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#867e8e]">
          Loading dashboard...
        </p>
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <div className="du-frame-ticks mx-auto flex w-full max-w-[90rem] flex-1 items-center justify-center border-x border-[#3b3440] px-6 py-16">
        <div className="w-full max-w-md space-y-5 rounded-xl border border-[#3b3440] bg-[#14121a] p-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#867e8e]">
              SESSION CHECK
            </p>
            <h1 className="text-xl font-medium tracking-[-0.02em] text-white">
              Unable to load your dashboard
            </h1>
            <p className="text-sm leading-relaxed text-[#867e8e]">{state.message}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={handleRetry} className="du-outline-button text-sm">
              Try again
            </button>
            <Link
              href="/login"
              className="rounded-lg px-3 py-2 text-sm text-[#867e8e] transition-colors hover:text-white"
            >
              Back to sign in
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const { user } = state.data;

  return (
    <div className="du-frame-ticks mx-auto flex w-full max-w-[90rem] flex-1 flex-col border-x border-[#3b3440]">
      <section
        aria-labelledby="dashboard-heading"
        className="du-fade-in flex flex-wrap items-center justify-between gap-4 border-b border-[#3b3440] px-6 py-8 sm:px-12 lg:px-16"
      >
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#867e8e]">DASHBOARD</p>
          <h1
            id="dashboard-heading"
            className="text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl"
          >
            {user.displayName}
          </h1>
          {user.displayName !== user.username ? (
            <p className="font-mono text-xs text-[#867e8e]">@{user.username}</p>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => void handleLogout()}
          disabled={isLoggingOut}
          className="du-outline-button disabled:cursor-wait disabled:opacity-60"
        >
          {isLoggingOut ? 'Logging out...' : 'Log out'}
        </button>
      </section>

      {logoutError ? (
        <div className="border-b border-[#3b3440] px-6 py-4 sm:px-12 lg:px-16">
          <p role="alert" className="text-sm text-red-300">
            {logoutError}
          </p>
        </div>
      ) : null}

      <section aria-label="Dashboard workspace" className="flex-1 px-6 py-12 sm:px-12 lg:px-16" />
    </div>
  );
}
