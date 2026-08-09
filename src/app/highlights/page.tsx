'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getAllHighlights, removeHighlight } from '@/components/HighlightSystem';

export default function HighlightsPage() {
  const [highlights, setHighlights] = useState(getAllHighlights());
  const [refreshed, setRefreshed] = useState(0);

  useEffect(() => {
    setHighlights(getAllHighlights());
  }, [refreshed]);

  const handleDelete = (id: string) => {
    removeHighlight(id);
    setRefreshed(r => r + 1);
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--theme-background)' }}>
      <div className="max-w-2xl mx-auto px-6 py-16 page-enter">
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-heading tracking-wider text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)] transition-colors mb-12">← 返回首页</Link>

        <h1 className="font-display text-2xl font-bold text-[var(--theme-text)] mb-2 text-center">我的划线</h1>
        <p className="text-sm text-[var(--theme-text-secondary)] text-center mb-12 font-body">阅读时选中文字，点击「划线」即可收藏</p>

        {highlights.length === 0 ? (
          <div className="text-center py-20 opacity-30">
            <span className="text-4xl block mb-4">📖</span>
            <p className="text-sm font-hand text-[var(--theme-text-secondary)]">还没有划线。翻开一本书，读到喜欢的句子就画下来。</p>
          </div>
        ) : (
          <div className="space-y-6">
            {highlights.map(h => (
              <div key={h.id} className="rounded-lg p-5 relative group" style={{ background: 'var(--theme-paper)', border: '1px solid var(--theme-border)' }}>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <Link href={`/novel/${h.workSlug}`} className="text-xs font-heading tracking-wider text-[var(--theme-accent)] hover:opacity-70 transition-opacity">
                    {h.workTitle || h.workSlug}
                  </Link>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-heading tracking-wider text-[var(--theme-text-secondary)] opacity-40">
                      {new Date(h.timestamp).toLocaleDateString('zh-CN')}
                    </span>
                    <button onClick={() => handleDelete(h.id)}
                      className="text-xs text-[var(--theme-text-secondary)] opacity-0 group-hover:opacity-30 hover:opacity-60 transition-opacity">✕</button>
                  </div>
                </div>
                <p className="font-body text-sm text-[var(--theme-text)] leading-relaxed pl-3"
                  style={{ borderLeft: '3px solid var(--theme-accent)', background: 'rgba(238,63,77,0.03)', padding: '0.5rem 0.75rem' }}>
                  {h.text}
                </p>
                <Link href={`/novel/${h.workSlug}/${h.chapterSlug}`}
                  className="inline-block mt-3 text-[10px] font-heading tracking-wider text-[var(--theme-text-secondary)] opacity-30 hover:opacity-60 transition-opacity">
                  查看原文 →
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
