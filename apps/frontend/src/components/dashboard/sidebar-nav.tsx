'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandEmblemGlyph, CloseCrossGlyph, SidebarPanelGlyph } from '@/components/icons/nav-icons';
import {
  DASHBOARD_NAV_GROUPS,
  isNavItemActive,
  SETTINGS_NAV_ITEM,
  type DashboardNavItem,
} from './navigation';
import { ProfileMenu } from './profile-menu';

interface SidebarNavProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function SidebarNav({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarNavProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMobile();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen, onCloseMobile]);

  const settingsActive = isNavItemActive(SETTINGS_NAV_ITEM.href, pathname);

  const renderSidebarBody = (isCollapsed: boolean, isMobileDrawer: boolean) => (
    <div className="flex h-full flex-col bg-[#121318] text-white">
      <div className="flex h-[68px] shrink-0 items-center border-b border-white/[0.07] px-3">
        <div className="flex min-w-0 flex-1 items-center pl-[6px]">
          <Link
            href="/dashboard"
            onClick={isMobileDrawer ? onCloseMobile : undefined}
            title={isCollapsed ? 'Discord Utils' : undefined}
            className="flex min-w-0 flex-1 items-center rounded-lg transition-opacity hover:opacity-90"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#121318]">
              <BrandEmblemGlyph className="h-[18px] w-[18px]" />
            </span>

            <span
              className={`grid min-w-0 flex-1 transition-[grid-template-columns,opacity,transform] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                isCollapsed
                  ? 'pointer-events-none -translate-x-1.5 grid-cols-[0fr] opacity-0'
                  : 'translate-x-0 grid-cols-[1fr] opacity-100 delay-[35ms]'
              }`}
            >
              <span className="block min-w-0 overflow-hidden whitespace-nowrap pl-3">
                <span className="block truncate text-[15px] font-semibold leading-tight tracking-[-0.025em] text-white">
                  discord.utils
                </span>
                <span className="mt-0.5 block truncate text-[11.5px] leading-tight text-[#787384]">
                  Personal workspace
                </span>
              </span>
            </span>
          </Link>

          {isMobileDrawer ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#867e8e] transition-colors hover:bg-white/[0.06] hover:text-white active:scale-[0.96]"
            >
              <CloseCrossGlyph className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              tabIndex={isCollapsed ? -1 : 0}
              aria-hidden={isCollapsed}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className={`flex h-8 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg text-[#7d7889] transition-[width,opacity,transform,color,background-color] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.06] hover:text-white active:scale-[0.96] motion-reduce:transition-none ${
                isCollapsed
                  ? 'pointer-events-none w-0 scale-90 opacity-0'
                  : 'w-8 scale-100 opacity-100'
              }`}
            >
              <SidebarPanelGlyph className="h-[18px] w-[18px] shrink-0" />
            </button>
          )}
        </div>
      </div>

      <nav
        aria-label="Workspace navigation"
        className="flex-1 overflow-x-hidden overflow-y-auto px-3 py-4"
      >
        <div className="space-y-5">
          {DASHBOARD_NAV_GROUPS.map((group, groupIndex) => (
            <div key={group.id} className="space-y-1">
              <div className="relative flex h-5 items-center px-2.5">
                <p
                  className={`truncate text-[11px] font-medium uppercase tracking-[0.09em] text-[#666272] transition-[opacity,transform] duration-[200ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isCollapsed
                      ? 'pointer-events-none -translate-x-1.5 opacity-0'
                      : 'translate-x-0 opacity-100 delay-[40ms]'
                  }`}
                >
                  {group.label}
                </p>

                {groupIndex > 0 ? (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 -translate-y-1/2 bg-white/[0.08] transition-opacity duration-[200ms] motion-reduce:transition-none ${
                      isCollapsed ? 'opacity-100 delay-[60ms]' : 'opacity-0'
                    }`}
                  />
                ) : null}
              </div>

              <ul className="space-y-0.5">
                {group.items.map((item) => (
                  <li key={item.id}>
                    <SidebarLink
                      item={item}
                      active={isNavItemActive(item.href, pathname)}
                      collapsed={isCollapsed}
                      onSelect={isMobileDrawer ? onCloseMobile : undefined}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      <div className="shrink-0 space-y-2.5 border-t border-white/[0.07] px-3 py-3">
        <SidebarLink
          item={SETTINGS_NAV_ITEM}
          active={settingsActive}
          collapsed={isCollapsed}
          onSelect={isMobileDrawer ? onCloseMobile : undefined}
        />

        <ProfileMenu collapsed={isCollapsed} />
      </div>
    </div>
  );

  return (
    <>
      <aside
        aria-label="Primary sidebar"
        className={`sticky top-0 z-30 hidden h-dvh shrink-0 border-r border-white/[0.07] transition-[width] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:block ${
          collapsed ? 'w-[72px]' : 'w-[264px]'
        }`}
      >
        {renderSidebarBody(collapsed, false)}
      </aside>

      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <button
            type="button"
            aria-label="Dismiss navigation menu"
            onClick={onCloseMobile}
            className="du-backdrop-in fixed inset-0 bg-black/65 backdrop-blur-[2px]"
          />
          <aside className="du-drawer-in relative z-10 h-dvh w-[280px] max-w-[85vw] border-r border-white/[0.08] shadow-[16px_0_48px_rgba(0,0,0,0.6)]">
            {renderSidebarBody(false, true)}
          </aside>
        </div>
      ) : null}
    </>
  );
}

interface SidebarLinkProps {
  item: DashboardNavItem;
  active: boolean;
  collapsed: boolean;
  onSelect?: () => void;
}

function SidebarLink({ item, active, collapsed, onSelect }: SidebarLinkProps) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onSelect}
      aria-current={active ? 'page' : undefined}
      title={collapsed ? item.label : undefined}
      className={`group flex h-10 items-center rounded-[10px] pl-[14.5px] pr-2.5 text-[13.5px] font-medium transition-colors duration-150 active:scale-[0.985] ${
        active
          ? 'bg-[#24252e] text-white ring-1 ring-inset ring-white/[0.08]'
          : 'text-[#aba6b8] hover:bg-white/[0.045] hover:text-[#f0eef6]'
      }`}
    >
      <Icon
        className={`h-[18px] w-[18px] shrink-0 transition-colors duration-150 ${
          active ? 'text-white' : 'text-[#757082] group-hover:text-[#cbc6d8]'
        }`}
      />

      <span
        className={`grid min-w-0 flex-1 items-center transition-[grid-template-columns,opacity,transform] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          collapsed
            ? 'pointer-events-none -translate-x-1.5 grid-cols-[0fr] opacity-0'
            : 'translate-x-0 grid-cols-[1fr] opacity-100 delay-[35ms]'
        }`}
      >
        <span className="flex min-w-0 items-center justify-between gap-2 overflow-hidden whitespace-nowrap pl-3">
          <span className="truncate">{item.label}</span>

          {item.status === 'planned' ? (
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] leading-none ${
                active ? 'bg-white/[0.1] text-[#d9d5e6]' : 'bg-white/[0.05] text-[#7c7788]'
              }`}
            >
              Soon
            </span>
          ) : null}
        </span>
      </span>
    </Link>
  );
}
