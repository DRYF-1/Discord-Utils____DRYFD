'use client';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorPageProps) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-rose-400">Runtime Error</p>
      <h1 className="text-2xl font-semibold tracking-tight text-white">Something went wrong</h1>
      <p className="text-sm text-[#98a2b3]">
        {error.message || 'An unexpected error occurred while rendering this view.'}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-2 rounded-lg bg-[#5865f2] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#4752c4]"
      >
        Try again
      </button>
    </main>
  );
}
