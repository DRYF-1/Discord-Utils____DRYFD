import { HealthResponseSchema, type HealthResponse } from '@discord-utils/shared';

const DEFAULT_API_URL = 'http://localhost:4000/api/v1';

export function getApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();
  return (configured && configured.length > 0 ? configured : DEFAULT_API_URL).replace(/\/+$/, '');
}

/**
 * Fetches and runtime-validates the NestJS backend health status.
 */
export async function fetchApiHealth(signal?: AbortSignal): Promise<HealthResponse> {
  const response = await fetch(`${getApiBaseUrl()}/health`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    cache: 'no-store',
    signal,
  });

  if (!response.ok) {
    throw new Error(`API health check failed with status ${response.status}`);
  }

  const json: unknown = await response.json();
  return HealthResponseSchema.parse(json);
}
