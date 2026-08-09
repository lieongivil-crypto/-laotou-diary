import { notFound } from 'next/navigation';
import { getWork, getAllWorkSlugs, getAuthorNote } from '@/lib/content';
import WorkDetailClient from '@/components/WorkDetailClient';

interface Props {
  params: { slug: string };
}

/**
 * 作品详情页 — SSG
 */
export async function generateStaticParams() {
  const slugs = getAllWorkSlugs();
  return slugs.map(slug => ({ slug }));
}

export default function WorkDetailPage({ params }: Props) {
  const work = getWork(params.slug);
  if (!work) notFound();

  const authorNoteContent = getAuthorNote(params.slug);

  return <WorkDetailClient work={work} authorNoteContent={authorNoteContent} />;
}
