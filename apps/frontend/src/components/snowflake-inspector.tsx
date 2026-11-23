'use client';

import { decodeSnowflake, SnowflakeIdSchema, type DecodedSnowflake } from '@discord-utils/shared';
import { Check, Copy, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';

const EXAMPLE_SNOWFLAKE = '175928847299117063';

export function SnowflakeInspector() {
  const [input, setInput] = useState(EXAMPLE_SNOWFLAKE);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const inspection = useMemo<{
    decoded: DecodedSnowflake | null;
    error: string | null;
  }>(() => {
    const trimmed = input.trim();
    if (!trimmed) {
      return { decoded: null, error: null };
    }

    const parsed = SnowflakeIdSchema.safeParse(trimmed);
    if (!parsed.success) {
      return {
        decoded: null,
        error: parsed.error.issues[0]?.message ?? 'Invalid Discord Snowflake ID',
      };
    }

    return { decoded: decodeSnowflake(parsed.data), error: null };
  }, [input]);

  async function handleCopy(label: string, value: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField((current) => (current === label ? null : current)), 1500);
    } catch {
      // Clipboard API may be unavailable in insecure contexts.
    }
  }

  return (
    <section
      aria-labelledby="snowflake-heading"
      className="rounded-xl border border-[#252b3b] bg-[#12151e] p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="snowflake-heading" className="text-lg font-semibold text-white">
            Discord Snowflake Inspector
          </h2>
          <p className="mt-1 text-sm text-[#98a2b3]">
            Decode a 64-bit Discord ID into its timestamp, worker, process, and increment fields
            using <code className="text-[#c7d2fe]">@discord-utils/shared</code>.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setInput(EXAMPLE_SNOWFLAKE)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#252b3b] bg-[#181c28] px-3 py-1.5 text-xs font-medium text-[#d0d5dd] transition hover:border-[#5865f2] hover:text-white"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#5865f2]" aria-hidden="true" />
          Load example ID
        </button>
      </div>

      <div className="mt-5">
        <label htmlFor="snowflake-input" className="block text-xs font-medium text-[#98a2b3]">
          Snowflake ID (17-20 digits)
        </label>
        <input
          id="snowflake-input"
          type="text"
          inputMode="numeric"
          spellCheck={false}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="e.g. 175928847299117063"
          className="mt-2 w-full rounded-lg border border-[#252b3b] bg-[#0b0d12] px-4 py-2.5 font-mono text-sm text-white outline-none transition focus:border-[#5865f2]"
        />
        {inspection.error ? (
          <p role="alert" className="mt-2 text-xs text-rose-400">
            {inspection.error}
          </p>
        ) : null}
      </div>

      {inspection.decoded ? (
        <div className="mt-6 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              label="UTC Timestamp"
              value={inspection.decoded.isoTimestamp}
              copied={copiedField === 'iso'}
              onCopy={() => void handleCopy('iso', inspection.decoded?.isoTimestamp ?? '')}
            />
            <MetricCard
              label="Unix (ms)"
              value={String(inspection.decoded.timestampMs)}
              copied={copiedField === 'unix'}
              onCopy={() => void handleCopy('unix', String(inspection.decoded?.timestampMs ?? ''))}
            />
            <MetricCard
              label="Worker / Process"
              value={`${inspection.decoded.workerId} / ${inspection.decoded.processId}`}
            />
            <MetricCard label="Increment" value={String(inspection.decoded.increment)} />
          </div>

          <div className="rounded-lg border border-[#252b3b] bg-[#0b0d12] p-4">
            <div className="flex items-center justify-between text-xs text-[#98a2b3]">
              <span>64-bit Binary Layout (42b Timestamp | 5b Worker | 5b Process | 12b Inc)</span>
            </div>
            <p className="mt-2 break-all font-mono text-xs leading-relaxed">
              <span className="text-indigo-400">{inspection.decoded.binary.slice(0, 42)}</span>{' '}
              <span className="text-emerald-400">{inspection.decoded.binary.slice(42, 47)}</span>{' '}
              <span className="text-amber-400">{inspection.decoded.binary.slice(47, 52)}</span>{' '}
              <span className="text-rose-400">{inspection.decoded.binary.slice(52)}</span>
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}

interface MetricCardProps {
  label: string;
  value: string;
  copied?: boolean;
  onCopy?: () => void;
}

function MetricCard({ label, value, copied, onCopy }: MetricCardProps) {
  return (
    <div className="rounded-lg border border-[#252b3b] bg-[#0b0d12] p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-[#98a2b3]">{label}</span>
        {onCopy ? (
          <button
            type="button"
            onClick={onCopy}
            aria-label={`Copy ${label}`}
            className="text-[#98a2b3] transition hover:text-white"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        ) : null}
      </div>
      <p className="mt-1.5 truncate font-mono text-sm font-medium text-white" title={value}>
        {value}
      </p>
    </div>
  );
}
