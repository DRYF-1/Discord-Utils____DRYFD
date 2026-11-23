import type { Metadata } from 'next';
import { SettingsWorkspace } from '@/components/dashboard/settings-workspace';

export const metadata: Metadata = {
  title: 'Settings',
  description: 'Review your connected Discord profile, 4K PNG avatar, and active session.',
};

export default function SettingsPage() {
  return <SettingsWorkspace />;
}
