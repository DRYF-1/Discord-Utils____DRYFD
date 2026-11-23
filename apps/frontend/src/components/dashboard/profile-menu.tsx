'use client';

import { useEffect, useId, useRef, useState } from 'react';
import {
  AddAccountGlyph,
  ChevronsVerticalGlyph,
  LogOutGlyph,
  SwitchAccountGlyph,
} from '@/components/icons/nav-icons';
import { useDashboardAuth } from './dashboard-auth-context';
import { UserAvatar } from './user-avatar';

interface ProfileMenuProps {
  collapsed?: boolean;
}

export function ProfileMenu({ collapsed = false }: ProfileMenuProps) {
  const { user, logout, isLoggingOut, logoutError, clearLogoutError } = useDashboardAuth();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const logoutButtonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleToggle = () => {
    if (!isOpen) {
      clearLogoutError();
    }
    setIsOpen((current) => !current);
  };

  const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      if (!isOpen) {
        clearLogoutError();
        setIsOpen(true);
        requestAnimationFrame(() => {
          logoutButtonRef.current?.focus();
        });
      } else {
        logoutButtonRef.current?.focus();
      }
    }
  };

  const popoverPositionClass = collapsed
    ? 'bottom-0 left-full ml-3 w-64 origin-bottom-left'
    : 'bottom-full left-0 right-0 mb-2 origin-bottom';

  return (
    <div ref={containerRef} className="relative">
      {isOpen ? (
        <div
          id={menuId}
          role="menu"
          aria-label="Account menu"
          className={`du-popover-in absolute z-50 rounded-xl border border-white/[0.1] bg-[#191a22] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.62)] ${popoverPositionClass}`}
        >
          <div className="mb-1 flex items-center gap-2.5 border-b border-white/[0.07] px-2.5 py-2">
            <UserAvatar user={user} size={34} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium leading-tight text-white">
                {user.displayName}
              </p>
              <p className="mt-0.5 truncate font-mono text-[11px] leading-tight text-[#867e8e]">
                @{user.username}
              </p>
            </div>
          </div>

          <div className="space-y-0.5 py-0.5">
            <button
              type="button"
              role="menuitem"
              disabled
              aria-disabled="true"
              title="Multi-account switching is coming soon"
              className="flex w-full cursor-not-allowed items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] text-[#7b7688] opacity-75"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <SwitchAccountGlyph className="h-[17px] w-[17px] shrink-0 text-[#666272]" />
                <span className="truncate">Switch account</span>
              </span>
              <span className="shrink-0 rounded-md bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.04em] text-[#7b7688]">
                Soon
              </span>
            </button>

            <button
              type="button"
              role="menuitem"
              disabled
              aria-disabled="true"
              title="Connecting additional accounts is coming soon"
              className="flex w-full cursor-not-allowed items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] text-[#7b7688] opacity-75"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <AddAccountGlyph className="h-[17px] w-[17px] shrink-0 text-[#666272]" />
                <span className="truncate">Add account</span>
              </span>
              <span className="shrink-0 rounded-md bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.04em] text-[#7b7688]">
                Soon
              </span>
            </button>
          </div>

          <div className="my-1 border-t border-white/[0.07]" />

          <button
            ref={logoutButtonRef}
            type="button"
            role="menuitem"
            disabled={isLoggingOut}
            onClick={() => void logout()}
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium text-[#e4dde8] transition-colors duration-150 hover:bg-rose-500/12 hover:text-rose-200 active:scale-[0.99] disabled:cursor-wait disabled:opacity-60"
          >
            <LogOutGlyph className="h-[17px] w-[17px] shrink-0 text-rose-300/85" />
            <span>{isLoggingOut ? 'Logging out...' : 'Log out'}</span>
          </button>

          {logoutError ? (
            <p
              role="alert"
              className="mt-1.5 rounded-lg border border-rose-500/25 bg-rose-500/10 px-2.5 py-1.5 text-[11.5px] leading-snug text-rose-200"
            >
              {logoutError}
            </p>
          ) : null}
        </div>
      ) : null}

      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        aria-label={
          collapsed ? `${user.displayName} (@${user.username}) account menu` : 'Open account menu'
        }
        title={collapsed ? `${user.displayName} (@${user.username})` : undefined}
        onClick={handleToggle}
        onKeyDown={handleTriggerKeyDown}
        className={`group flex w-full cursor-pointer items-center rounded-xl border py-2 pl-[5px] pr-2 transition-colors duration-150 active:scale-[0.985] ${
          isOpen
            ? 'border-white/[0.14] bg-[#21222c]'
            : 'border-white/[0.07] bg-[#1a1b22] hover:border-white/[0.12] hover:bg-[#20212a]'
        }`}
      >
        <UserAvatar user={user} size={36} />

        <span
          className={`grid min-w-0 flex-1 items-center transition-[grid-template-columns,opacity,transform] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            collapsed
              ? 'pointer-events-none -translate-x-1.5 grid-cols-[0fr] opacity-0'
              : 'translate-x-0 grid-cols-[1fr] opacity-100 delay-[35ms]'
          }`}
        >
          <span className="flex min-w-0 items-center justify-between gap-2 overflow-hidden pl-2.5">
            <span className="min-w-0 flex-1 text-left">
              <span className="block truncate text-[13.5px] font-medium leading-tight text-white">
                {user.displayName}
              </span>
              <span className="mt-0.5 block truncate font-mono text-[11.5px] leading-tight text-[#867e8e]">
                @{user.username}
              </span>
            </span>
            <ChevronsVerticalGlyph
              className={`h-4 w-4 shrink-0 transition-colors duration-150 ${
                isOpen ? 'text-white' : 'text-[#736e7e] group-hover:text-[#c7c2d2]'
              }`}
            />
          </span>
        </span>
      </button>
    </div>
  );
}
