import { getAllWorks, getChapters, getChapterContent } from '@/lib/content';
import SearchClient from '@/components/SearchClient';

/**
 * 搜索页 — Server Component
 * 构建时生成搜索索引
 */
export default function SearchPage() {
  const works = getAllWorks();

  const index = works.map(w => {
    const chapters: { slug: string; title: string; content: string }[] = [];
    try {
      const chList = getChapters(w.slug);
      for (const ch of chList) {
        const content = getChapterContent(w.slug, ch.slug);
        if (content) chapters.push({ slug: ch.slug, title: ch.title, content });
      }
    } catch { /* no chapters */ }

    return {
      slug: w.slug,
      title: w.title,
      subtitle: w.subtitle,
      category: w.category,
      cp: w.cp,
      words: w.words,
      tags: w.tags,
      summary: w.subtitle,
      chapters,
    };
  });

  return <SearchClient index={index} />;
}
