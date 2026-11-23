import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PLANNED_TOOL_MAP } from '@/components/dashboard/navigation';
import { PlannedToolView } from '@/components/dashboard/planned-tool-view';

interface PlannedToolPageProps {
  params: Promise<{ tool: string }>;
}

export async function generateMetadata({ params }: PlannedToolPageProps): Promise<Metadata> {
  const { tool } = await params;
  const item = PLANNED_TOOL_MAP[tool];
  if (!item) {
    return { title: 'Not Found' };
  }
  return {
    title: item.label,
    description: item.summary,
  };
}

export default async function PlannedToolPage({ params }: PlannedToolPageProps) {
  const { tool } = await params;
  const item = PLANNED_TOOL_MAP[tool];
  if (!item) {
    notFound();
  }

  return <PlannedToolView tool={item} />;
}
