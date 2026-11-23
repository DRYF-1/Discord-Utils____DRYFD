'use client';

import type { HealthResponse } from '@discord-utils/shared';
import { Activity, AlertCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { fetchApiHealth } from '@/lib/api-client';

type StatusState =
  { kind: 'loading' } | { kind: 'online'; health: HealthResponse } | { kind: 'offline' };

export function ApiStatusBadge() {
  const [state, setState] = useState<StatusState>({ kind: 'loading' });

  useEffect(() => {
    const controller = new AbortController();

    fetchApiHealth(controller.signal)
      .then((health) => {
        setState({ kind: 'online', health });
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setState({ kind: 'offline' });
        }
      });

    return () => controller.abort();
  }, []);

  if (state.kind === 'loading') {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-[#252b3b] bg-[#12151e] px-3 py-1 text-xs text-[#98a2b3]">
        <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
        <span>Checking backend API...</span>
      </div>
    );
  }

  if (state.kind === 'online') {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
        <Activity className="h-3.5 w-3.5" aria-hidden="true" />
        <span>
          API Online | v{state.health.version} ({state.health.environment})
        </span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#252b3b] bg-[#12151e] px-3 py-1 text-xs text-[#98a2b3]">
      <AlertCircle className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
      <span>Backend API offline (run pnpm dev:backend)</span>
    </div>
  );
}
