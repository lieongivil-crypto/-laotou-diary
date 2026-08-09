import { getAllWorks, getChapterContent } from './content';
import type { WorkListItem } from './types';

export interface SearchResult {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  cp: string;
  words: number;
  excerpt: string;
  matchType: 'title' | 'tag' | 'summary' | 'content';
}

export interface SearchIndex {
  works: {
    slug: string;
    title: string;
    subtitle: string;
    category: string;
    cp: string;
    words: number;
    tags: string[];
    summary: string;
    chapters: { slug: string; title: string; content: string }[];
  }[];
}

export function buildSearchIndex(): SearchIndex {
  const works = getAllWorks();

  return {
    works: works.map((w: WorkListItem) => {
      // Import dynamically to avoid circular dependency
      const { getChapters, getChapterContent: getChContent } =
        require('./content') as typeof import('./content');
      const chapters: { slug: string; title: string; content: string }[] = [];
      try {
        const chapterList = getChapters(w.slug);
        for (const ch of chapterList) {
          const content = getChContent(w.slug, ch.slug);
          if (content) {
            chapters.push({ slug: ch.slug, title: ch.title, content });
          }
        }
      } catch {
        // Works without chapters
      }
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
    }),
  };
}

export function search(query: string, index: SearchIndex): SearchResult[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  const results: SearchResult[] = [];

  for (const work of index.works) {
    // Match in title
    if (work.title.toLowerCase().includes(q)) {
      results.push({
        slug: work.slug,
        title: work.title,
        subtitle: work.subtitle,
        category: work.category,
        cp: work.cp,
        words: work.words,
        excerpt: work.subtitle,
        matchType: 'title',
      });
      continue;
    }

    // Match in tags
    if (work.tags.some(t => t.toLowerCase().includes(q))) {
      results.push({
        slug: work.slug,
        title: work.title,
        subtitle: work.subtitle,
        category: work.category,
        cp: work.cp,
        words: work.words,
        excerpt: `标签: ${work.tags.join(', ')}`,
        matchType: 'tag',
      });
      continue;
    }

    // Match in summary
    if (work.summary.toLowerCase().includes(q)) {
      results.push({
        slug: work.slug,
        title: work.title,
        subtitle: work.subtitle,
        category: work.category,
        cp: work.cp,
        words: work.words,
        excerpt: excerptAround(work.summary, q),
        matchType: 'summary',
      });
      continue;
    }

    // Match in chapter content
    for (const ch of work.chapters) {
      if (ch.content.toLowerCase().includes(q)) {
        results.push({
          slug: work.slug,
          title: work.title,
          subtitle: work.subtitle,
          category: work.category,
          cp: work.cp,
          words: work.words,
          excerpt: `第${work.chapters.indexOf(ch) + 1}章 · ${ch.title}: ${excerptAround(ch.content, q)}`,
          matchType: 'content',
        });
        break; // One result per work
      }
    }
  }

  return results;
}

function excerptAround(text: string, query: string, context = 40): string {
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx < 0) return text.slice(0, 100) + '…';

  const start = Math.max(0, idx - context);
  const end = Math.min(text.length, idx + query.length + context);
  let excerpt = text.slice(start, end).replace(/\n/g, ' ').trim();
  if (start > 0) excerpt = '…' + excerpt;
  if (end < text.length) excerpt = excerpt + '…';
  return excerpt;
}
