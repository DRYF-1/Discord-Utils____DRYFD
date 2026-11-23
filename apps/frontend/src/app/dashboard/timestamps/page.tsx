import type { Metadata } from 'next';
import { TimestampBuilder } from '@/components/dashboard/timestamp-builder';

export const metadata: Metadata = {
  title: 'Timestamps',
  description: 'Generate dynamic Discord timestamp tags for any date and time.',
};

export default function TimestampsPage() {
  return <TimestampBuilder />;
}
