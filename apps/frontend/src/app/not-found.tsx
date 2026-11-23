import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-[#98a2b3]">404</p>
      <h1 className="text-2xl font-semibold tracking-tight text-white">Page not found</h1>
      <p className="text-sm text-[#98a2b3]">
        The utility or route you requested does not exist in this workspace.
      </p>
      <Link
        href="/"
        className="mt-2 rounded-lg border border-[#252b3b] bg-[#12151e] px-4 py-2 text-sm font-medium text-white transition hover:border-[#5865f2]"
      >
        Return home
      </Link>
    </main>
  );
}
