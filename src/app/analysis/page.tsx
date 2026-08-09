import { getAllAnalysisPosts } from '@/lib/analysis';
import Link from 'next/link';

export const metadata = {
  title: '分析帖 — 老头日记',
};

export default function AnalysisListPage() {
  const posts = getAllAnalysisPosts();

  return (
    <div className="min-h-screen" style={{ background: 'var(--theme-background)' }}>
      <div className="max-w-2xl mx-auto px-6 py-16 page-enter">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-heading tracking-wider
                     text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)]
                     transition-colors mb-12"
        >
          ← 返回首页
        </Link>

        <h1 className="font-display text-2xl font-bold text-[var(--theme-text)] mb-2 text-center">
          📝 分析帖
        </h1>
        <p className="text-sm text-[var(--theme-text-secondary)] text-center mb-12 font-body">
          人物 · CP · 世界观
        </p>

        {posts.length === 0 ? (
          <p className="text-center py-20 text-[var(--theme-text-secondary)] font-body">
            暂无分析帖
          </p>
        ) : (
          <div className="space-y-4">
            {posts.map(post => (
              <Link
                key={post.slug}
                href={`/analysis/${post.slug}`}
                className="block rounded-lg p-6 transition-all hover:shadow-sm card-hover"
                style={{
                  background: 'var(--theme-paper)',
                  border: '1px solid var(--theme-border)',
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      className="inline-block px-2 py-0.5 text-[10px] font-heading tracking-wider rounded-full mb-2"
                      style={{
                        background: 'var(--theme-decoration)',
                        color: 'var(--theme-accent)',
                      }}
                    >
                      {post.category}
                    </span>
                    <h2 className="font-heading text-base font-semibold text-[var(--theme-text)]">
                      {post.title}
                    </h2>
                  </div>
                  <span className="text-xs text-[var(--theme-text-secondary)] opacity-30 font-heading mt-1">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
