import type { Metadata } from 'next';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Your Discord-Utils dashboard.',
};

export default function DashboardPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#16171d] text-white">
      <SiteHeader showSignIn={false} showNavLinks={false} />
      <main className="flex flex-1 flex-col">
        <DashboardShell />
      </main>
    </div>
  );
}
