import {
  AuthMeResponseSchema,
  HealthResponseSchema,
  LogoutResponseSchema,
  type AuthMeResponse,
  type HealthResponse,
  type LogoutResponse,
} from '@discord-utils/shared';

const DEFAULT_API_URL = 'http://localhost:4000/api/v1';

export function getApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();
  return (configured && configured.length > 0 ? configured : DEFAULT_API_URL).replace(/\/+$/, '');
}

export function getDiscordLoginUrl(): string {
  return `${getApiBaseUrl()}/auth/discord`;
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

/**
 * Returns the currently signed-in user and active session, or null if not signed in (401).
 */
export async function fetchCurrentUser(signal?: AbortSignal): Promise<AuthMeResponse | null> {
  const response = await fetch(`${getApiBaseUrl()}/auth/me`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    credentials: 'include',
    cache: 'no-store',
    signal,
  });

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Failed to verify session (status ${response.status})`);
  }

  const json: unknown = await response.json();
  return AuthMeResponseSchema.parse(json);
}

/**
 * Marks the active session as logged out on the backend and clears the session cookie.
 */
export async function logoutCurrentSession(signal?: AbortSignal): Promise<LogoutResponse> {
  const response = await fetch(`${getApiBaseUrl()}/auth/logout`, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    credentials: 'include',
    cache: 'no-store',
    signal,
  });

  if (!response.ok) {
    throw new Error(`Failed to sign out (status ${response.status})`);
  }

  const json: unknown = await response.json();
  return LogoutResponseSchema.parse(json);
}
