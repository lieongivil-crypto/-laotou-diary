import { notFound } from 'next/navigation';
import { getWork, getChapterContent, getAllWorkSlugs, getAllChapterSlugs } from '@/lib/content';
import ReadingLayout from '@/components/ReadingLayout';

interface Props {
  params: { slug: string; chapter: string };
}

/**
 * 阅读页面 — SSG
 * 为每个作品的每个章节生成静态页面
 */
export async function generateStaticParams() {
  const slugs = getAllWorkSlugs();
  const params: { slug: string; chapter: string }[] = [];

  for (const slug of slugs) {
    const chapterSlugs = getAllChapterSlugs(slug);
    for (const chapter of chapterSlugs) {
      params.push({ slug, chapter });
    }
  }

  return params;
}

export default function ReadingPage({ params }: Props) {
  const work = getWork(params.slug);
  if (!work) notFound();

  const content = getChapterContent(params.slug, params.chapter);
  if (!content) notFound();

  return (
    <ReadingLayout
      title={work.metadata.title}
      content={content}
      chapters={work.chapters}
      currentChapterSlug={params.chapter}
      workSlug={params.slug}
      musicSrc={work.metadata.music}
      themeKey={work.metadata.theme}
    />
  );
}
