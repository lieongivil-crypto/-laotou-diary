'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface WorkIndex {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  cp: string;
  words: number;
  tags: string[];
  summary: string;
  chapters: { slug: string; title: string; content: string }[];
}

interface SearchResult {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  cp: string;
  words: number;
  excerpt: string;
  matchType: 'title' | 'tag' | 'summary' | 'content';
}

interface Props {
  index: WorkIndex[];
}

function search(query: string, index: WorkIndex[]): SearchResult[] {
  const q = query.toLowerCase().trim();
  if (!q || q.length < 1) return [];

  const results: SearchResult[] = [];
  const seen = new Set<string>();

  for (const work of index) {
    if (seen.has(work.slug)) continue;

    // Title match
    if (work.title.toLowerCase().includes(q)) {
      results.push({ slug: work.slug, title: work.title, subtitle: work.subtitle, category: work.category, cp: work.cp, words: work.words, excerpt: work.subtitle, matchType: 'title' });
      seen.add(work.slug);
      continue;
    }

    // Tag match
    if (work.tags.some(t => t.toLowerCase().includes(q))) {
      results.push({ slug: work.slug, title: work.title, subtitle: work.subtitle, category: work.category, cp: work.cp, words: work.words, excerpt: `标签: ${work.tags.join('、')}`, matchType: 'tag' });
      seen.add(work.slug);
      continue;
    }

    // Summary match
    if (work.summary.toLowerCase().includes(q)) {
      const idx = work.summary.toLowerCase().indexOf(q);
      const start = Math.max(0, idx - 25);
      const end = Math.min(work.summary.length, idx + q.length + 25);
      let ex = work.summary.slice(start, end);
      if (start > 0) ex = '…' + ex;
      if (end < work.summary.length) ex = ex + '…';
      results.push({ slug: work.slug, title: work.title, subtitle: work.subtitle, category: work.category, cp: work.cp, words: work.words, excerpt: ex, matchType: 'summary' });
      seen.add(work.slug);
      continue;
    }

    // Content match
    for (const ch of work.chapters) {
      if (ch.content.toLowerCase().includes(q)) {
        const idx = ch.content.toLowerCase().indexOf(q);
        const start = Math.max(0, idx - 30);
        const end = Math.min(ch.content.length, idx + q.length + 30);
        let ex = ch.content.slice(start, end).replace(/\n/g, ' ');
        if (start > 0) ex = '…' + ex;
        if (end < ch.content.length) ex = ex + '…';
        results.push({ slug: work.slug, title: work.title, subtitle: `${ch.title}: ${ex}`, category: work.category, cp: work.cp, words: work.words, excerpt: `${ch.title} · ${ex}`, matchType: 'content' });
        seen.add(work.slug);
        break;
      }
    }
  }

  return results;
}

const typeLabel: Record<string, string> = {
  title: '标题',
  tag: '标签',
  summary: '简介',
  content: '正文',
};

export default function SearchClient({ index }: Props) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => search(query, index), [query, index]);

  return (
    <div className="min-h-screen" style={{ background: 'var(--theme-background)' }}>
      <div className="max-w-2xl mx-auto px-6 py-16 page-enter">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-heading tracking-wider text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)] transition-colors mb-12"
        >
          ← 返回首页
        </Link>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-2xl font-bold text-[var(--theme-text)] mb-8 text-center">
            搜索作品
          </h1>

          {/* 搜索框 */}
          <div className="relative mb-10">
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="搜索标题、标签、正文关键词…"
              autoFocus
              className="w-full px-5 py-4 rounded-full font-body text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-text-secondary)] placeholder:opacity-30 focus:outline-none transition-all"
              style={{
                background: 'var(--theme-paper)',
                border: '2px solid var(--theme-border)',
              }}
            />
            <span className="absolute right-5 top-1/2 -translate-y-1/2 text-sm opacity-30">
              ⌘
            </span>
          </div>

          {/* 搜索结果 */}
          {query && (
            <div className="space-y-3">
              <p className="text-xs font-heading tracking-wider text-[var(--theme-text-secondary)] opacity-50 mb-4">
                {results.length > 0 ? `找到 ${results.length} 篇` : '没有找到相关作品'}
              </p>

              {results.map((r, i) => (
                <motion.div
                  key={r.slug}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={`/novel/${r.slug}`}
                    className="block rounded-lg p-5 transition-all hover:shadow-sm"
                    style={{
                      background: 'var(--theme-paper)',
                      border: '1px solid var(--theme-border)',
                    }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-heading text-sm font-semibold text-[var(--theme-text)]">
                            {r.title}
                          </h3>
                          <span
                            className="text-[9px] font-heading tracking-wider px-1.5 py-0.5 rounded-full"
                            style={{
                              background: 'var(--theme-decoration)',
                              color: 'var(--theme-accent)',
                            }}
                          >
                            {typeLabel[r.matchType]}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--theme-text-secondary)] leading-relaxed line-clamp-2 font-body">
                          {r.excerpt}
                        </p>
                      </div>
                      <div className="flex-shrink-0 text-right">
                        <span className="text-[10px] font-heading tracking-wider text-[var(--theme-accent)]">
                          {r.category}
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
