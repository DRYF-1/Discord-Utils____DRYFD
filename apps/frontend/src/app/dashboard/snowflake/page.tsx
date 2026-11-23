import type { Metadata } from 'next';
import { SnowflakeWorkspace } from '@/components/dashboard/snowflake-workspace';

export const metadata: Metadata = {
  title: 'Snowflake ID',
  description: 'Decode any 64-bit Discord Snowflake ID into timestamps and bitfields.',
};

export default function SnowflakePage() {
  return <SnowflakeWorkspace />;
}
