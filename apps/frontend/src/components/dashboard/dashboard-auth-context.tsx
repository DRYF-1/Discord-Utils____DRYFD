'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useRouter } from 'next/navigation';
import type { AuthMeResponse, AuthSessionSummary, AuthUser } from '@discord-utils/shared';
import { fetchCurrentUser, logoutCurrentSession } from '@/lib/api-client';

export type DashboardAuthStatus =
  | { status: 'loading' }
  | { status: 'ready'; data: AuthMeResponse }
  | { status: 'error'; message: string };

interface DashboardAuthContextValue {
  user: AuthUser;
  session: AuthSessionSummary;
  isLoggingOut: boolean;
  logoutError: string | null;
  logout: () => Promise<void>;
  clearLogoutError: () => void;
}

const DashboardAuthContext = createContext<DashboardAuthContextValue | null>(null);

export function useDashboardSessionLoader() {
  const router = useRouter();
  const [state, setState] = useState<DashboardAuthStatus>({ status: 'loading' });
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

  const retry = useCallback(() => {
    setState({ status: 'loading' });
    setReloadKey((current) => current + 1);
  }, []);

  const logout = useCallback(async () => {
    setLogoutError(null);
    setIsLoggingOut(true);

    try {
      await logoutCurrentSession();
      router.replace('/login');
    } catch {
      setIsLoggingOut(false);
      setLogoutError('Could not complete sign out. Please try again.');
    }
  }, [router]);

  const clearLogoutError = useCallback(() => {
    setLogoutError(null);
  }, []);

  return {
    state,
    retry,
    logout,
    isLoggingOut,
    logoutError,
    clearLogoutError,
  };
}

interface DashboardAuthProviderProps {
  data: AuthMeResponse;
  isLoggingOut: boolean;
  logoutError: string | null;
  logout: () => Promise<void>;
  clearLogoutError: () => void;
  children: ReactNode;
}

export function DashboardAuthProvider({
  data,
  isLoggingOut,
  logoutError,
  logout,
  clearLogoutError,
  children,
}: DashboardAuthProviderProps) {
  const value = useMemo<DashboardAuthContextValue>(
    () => ({
      user: data.user,
      session: data.session,
      isLoggingOut,
      logoutError,
      logout,
      clearLogoutError,
    }),
    [data.user, data.session, isLoggingOut, logoutError, logout, clearLogoutError],
  );

  return <DashboardAuthContext.Provider value={value}>{children}</DashboardAuthContext.Provider>;
}

export function useDashboardAuth(): DashboardAuthContextValue {
  const context = useContext(DashboardAuthContext);
  if (!context) {
    throw new Error('useDashboardAuth must be used inside DashboardAuthProvider.');
  }
  return context;
}
