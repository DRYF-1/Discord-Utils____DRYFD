import type { Metadata } from 'next';
import { OverviewWorkspace } from '@/components/dashboard/overview-workspace';

export const metadata: Metadata = {
  title: 'Overview',
  description: 'Workspace overview and quick access to Discord-Utils tools.',
};

export default function DashboardPage() {
  return <OverviewWorkspace />;
}
