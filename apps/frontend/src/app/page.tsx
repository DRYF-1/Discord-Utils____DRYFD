import { BookOpen, Cpu, ShieldCheck, Wrench } from 'lucide-react';
import { ApiStatusBadge } from '@/components/api-status-badge';
import { SnowflakeInspector } from '@/components/snowflake-inspector';

const WORKSPACE_OVERVIEW = [
  {
    title: 'Next.js Frontend',
    description:
      'App Router setup with Server Components by default, security headers, AVIF/WebP images, local font optimization, and standalone output.',
    icon: Cpu,
  },
  {
    title: 'NestJS + Fastify API',
    description:
      'Fastify adapter configured with Helmet, Brotli/Gzip compression, global rate limiting, Zod env validation, and Swagger docs.',
    icon: ShieldCheck,
  },
  {
    title: 'Shared Package',
    description:
      'Common Zod schemas, API response types, and pure Discord helpers live in @discord-utils/shared so frontend and backend stay in sync.',
    icon: Wrench,
  },
] as const;

export default function HomePage() {
  return (
    <div className="min-h-dvh">
      <header className="border-b border-[#252b3b] bg-[#0b0d12]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5865f2] font-mono text-sm font-bold text-white">
              DU
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight text-white">Discord-Utils</p>
              <p className="text-xs text-[#98a2b3]">Educational Discord Tools</p>
            </div>
          </div>
          <ApiStatusBadge />
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-10 px-6 py-12">
        <section className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#5865f2]/40 bg-[#5865f2]/10 px-3 py-1 text-xs font-medium text-[#c7d2fe]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>For Educational Purposes Only</span>
          </div>
          <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Discord utilities built with Next.js and NestJS.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#98a2b3]">
            A starter workspace for building educational Discord utilities, inspecting Discord data
            formats, and keeping frontend and backend code sharing strict TypeScript types.
          </p>
        </section>

        <SnowflakeInspector />

        <section aria-labelledby="architecture-heading" className="space-y-4">
          <h2
            id="architecture-heading"
            className="text-sm font-semibold uppercase tracking-wider text-[#98a2b3]"
          >
            Stack Overview
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {WORKSPACE_OVERVIEW.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="rounded-xl border border-[#252b3b] bg-[#12151e] p-5 transition hover:border-[#343d54]"
              >
                <Icon className="h-5 w-5 text-[#5865f2]" aria-hidden="true" />
                <h3 className="mt-3 text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#98a2b3]">{description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
