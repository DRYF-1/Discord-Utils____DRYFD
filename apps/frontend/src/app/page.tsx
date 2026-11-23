import Link from 'next/link';
import {
  ArrowUpRightIcon,
  ClockGlyph,
  DiscordMark,
  ParenthesizedCheck,
  ShieldCheckGlyph,
  UserCardGlyph,
} from '@/components/icons/ui-icons';
import { SiteHeader } from '@/components/site-header';
import { SnowflakeInspector } from '@/components/snowflake-inspector';

const FEATURES = [
  {
    id: 'lookup',
    title: 'Instant ID Lookup',
    description:
      'Check the exact creation date of any Discord account, server, or message using its public ID.',
    icon: UserCardGlyph,
  },
  {
    id: 'timestamps',
    title: 'Smart Timestamps',
    description:
      "Turn any date into a Discord timestamp tag that displays in every member's local time automatically.",
    icon: ClockGlyph,
  },
  {
    id: 'private',
    title: 'Simple & Safe Sign-In',
    description:
      'Connect with your Discord account in one click. No passwords to manage and built strictly for educational use.',
    icon: ShieldCheckGlyph,
  },
] as const;

const LOOKUP_STEPS = [
  'Open Discord User Settings and switch on Developer Mode under Advanced',
  'Right-click any user, server, or message and select Copy ID',
  'Paste the ID here to view its creation date and ready-to-paste timestamp tag',
] as const;

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#16171d] text-white">
      <SiteHeader showSignIn showNavLinks />

      <main className="flex-1">
        <section className="border-b border-[#3b3440]">
          <div className="du-frame-ticks mx-auto grid max-w-[90rem] border-x border-[#3b3440] lg:grid-cols-2">
            <div className="du-fade-in flex flex-col justify-center border-b border-[#3b3440] px-6 py-16 sm:px-12 lg:min-h-[600px] lg:border-r lg:border-b-0 lg:px-16 lg:py-20">
              <div className="max-w-xl space-y-7">
                <div className="space-y-4">
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#867e8e]">
                    DISCORD<span className="text-white">(UTILS)</span>
                  </p>
                  <h1
                    className="text-4xl font-medium leading-[1.06] tracking-[-0.045em] text-white sm:text-5xl lg:text-[3.75rem]"
                    style={{ textWrap: 'balance' }}
                  >
                    Smarter tools for your Discord.
                  </h1>
                  <p className="max-w-lg text-base leading-relaxed text-[#867e8e] sm:text-lg">
                    Look up account dates, generate dynamic timestamps, and keep everyday Discord
                    utilities in one fast, distraction-free workspace.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link href="/login" className="du-primary-button">
                    <DiscordMark className="h-4 w-5 text-[#7d88ff]" />
                    <span>Sign in with Discord</span>
                  </Link>
                  <a href="#lookup" className="du-outline-button">
                    <span>Try ID Lookup</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="du-ray-stage flex min-h-[420px] items-center justify-center p-6 sm:p-10 lg:p-14">
              <HeroPreviewWindow />
            </div>
          </div>
        </section>

        <section
          id="features"
          aria-labelledby="features-heading"
          className="border-b border-[#3b3440]"
        >
          <div className="du-frame-ticks mx-auto max-w-[90rem] border-x border-[#3b3440]">
            <div className="border-b border-[#3b3440] px-6 py-12 sm:px-12 lg:px-16">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#867e8e]">
                EVERYDAY UTILITIES
              </p>
              <h2
                id="features-heading"
                className="mt-3 text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl"
              >
                Built to stay out of your way.
              </h2>
            </div>

            <div className="grid divide-y divide-[#3b3440] md:grid-cols-3 md:divide-x md:divide-y-0">
              {FEATURES.map(({ id, title, description, icon: Icon }) => (
                <article key={id} className="p-8 sm:p-10 lg:p-12">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#3b3440] bg-[#14121a] text-[#b39aff]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 text-xl font-medium tracking-[-0.02em] text-white">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#867e8e]">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="lookup" aria-labelledby="lookup-heading" className="border-b border-[#3b3440]">
          <div className="du-frame-ticks mx-auto grid max-w-[90rem] border-x border-[#3b3440] lg:grid-cols-2">
            <div className="flex flex-col justify-center border-b border-[#3b3440] px-6 py-14 sm:px-12 lg:border-r lg:border-b-0 lg:px-16 lg:py-20">
              <div className="max-w-md space-y-6">
                <div className="space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#867e8e]">
                    TRY IT NOW
                  </p>
                  <h2
                    id="lookup-heading"
                    className="text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl"
                  >
                    Look up any Discord ID.
                  </h2>
                  <p className="text-base leading-relaxed text-[#867e8e]">
                    Every user, server, and message on Discord carries its exact creation time
                    inside its ID. Paste one to decode it instantly.
                  </p>
                </div>

                <ul className="space-y-3 pt-1">
                  {LOOKUP_STEPS.map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-sm text-[#d4d0dc]">
                      <ParenthesizedCheck className="mt-0.5 h-4 w-5 shrink-0 text-[#867e8e]" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-center bg-[#14121a]/60 px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
              <div className="w-full max-w-lg">
                <SnowflakeInspector />
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-[#3b3440]">
          <div className="du-frame-ticks mx-auto flex max-w-[90rem] flex-col items-center justify-center border-x border-[#3b3440] px-6 py-20 text-center sm:px-12">
            <h2 className="text-3xl font-medium tracking-[-0.035em] text-white sm:text-4xl">
              Ready to get started?
            </h2>
            <p className="mt-3 max-w-md text-base text-[#867e8e]">
              Sign in with your Discord account to access your tools and preferences.
            </p>
            <div className="mt-8">
              <Link href="/login" className="du-primary-button">
                <DiscordMark className="h-4 w-5 text-[#7d88ff]" />
                <span>Sign in with Discord</span>
                <ArrowUpRightIcon className="h-4 w-4 text-[#b39aff]" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-between gap-4 border-x border-[#3b3440] px-6 py-6 text-xs text-[#867e8e]">
          <span className="font-semibold tracking-[-0.03em] text-white">
            DISCORD UTILS<span className="text-[#b39aff]">.</span>
          </span>
          <span>For educational purposes only.</span>
        </div>
      </footer>
    </div>
  );
}

function HeroPreviewWindow() {
  return (
    <div className="du-stage-window relative z-10 w-full max-w-md overflow-hidden rounded-xl">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#22ff73]" />
          <span className="text-xs font-medium text-white">Quick Preview</span>
        </div>
        <span className="font-mono text-[11px] text-[#867e8e]">Discord-Utils</span>
      </div>

      <div className="space-y-4 p-5">
        <div className="rounded-lg border border-white/10 bg-white/[0.025] p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#867e8e]">Timestamp preview</span>
            <span className="rounded bg-[#5865f2]/20 px-2 py-0.5 font-mono text-[11px] text-[#b39aff]">
              Auto timezone
            </span>
          </div>
          <p className="mt-2.5 text-sm text-white">
            Game night starts{' '}
            <span className="rounded bg-white/10 px-1.5 py-0.5 font-medium text-white">
              in 2 hours
            </span>
          </p>
          <p className="mt-2 font-mono text-xs text-[#867e8e]">&lt;t:1763883600:R&gt;</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-white/10 bg-white/[0.025] p-3.5">
            <p className="text-xs text-[#867e8e]">Account age</p>
            <p className="mt-1 text-sm font-medium text-white">Apr 30, 2016</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.025] p-3.5">
            <p className="text-xs text-[#867e8e]">Sign-in</p>
            <p className="mt-1 text-sm font-medium text-[#22ff73]">One click</p>
          </div>
        </div>
      </div>
    </div>
  );
}
