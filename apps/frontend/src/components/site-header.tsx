import Link from 'next/link';

interface SiteHeaderProps {
  showSignIn?: boolean;
  showNavLinks?: boolean;
}

export function SiteHeader({ showSignIn = true, showNavLinks = true }: SiteHeaderProps) {
  return (
    <header className="du-header-chrome sticky top-0 z-30 border-b border-[#3b3440]">
      <div className="mx-auto flex h-[72px] max-w-[90rem] items-center justify-between gap-4 border-x border-[#3b3440] px-6">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="text-base font-semibold tracking-[-0.04em] text-white transition-opacity hover:opacity-85"
          >
            DISCORD UTILS<span className="text-[#b39aff]">.</span>
          </Link>

          {showNavLinks ? (
            <nav aria-label="Primary" className="hidden items-center gap-6 sm:flex">
              <a
                href="#features"
                className="text-sm font-medium text-[#867e8e] transition-colors hover:text-white"
              >
                Features
              </a>
              <a
                href="#lookup"
                className="text-sm font-medium text-[#867e8e] transition-colors hover:text-white"
              >
                ID Lookup
              </a>
            </nav>
          ) : null}
        </div>

        {showSignIn ? (
          <Link
            href="/login"
            className="rounded-lg border border-[#3b3440] px-4 py-2 text-sm font-medium text-white transition hover:border-white hover:bg-white hover:text-[#16171d] active:scale-[0.98]"
          >
            Sign in
          </Link>
        ) : null}
      </div>
    </header>
  );
}
