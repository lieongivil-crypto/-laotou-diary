import { notFound } from 'next/navigation';
import { getAnalysisPost, getAllAnalysisPosts } from '@/lib/analysis';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllAnalysisPosts().map(p => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props) {
  const post = getAnalysisPost(params.slug);
  if (!post) return { title: '分析帖 — 老头日记' };
  return { title: `${post.title} — 老头日记` };
}

export default function AnalysisPostPage({ params }: Props) {
  const post = getAnalysisPost(params.slug);
  if (!post) notFound();

  return (
    <div className="min-h-screen" style={{ background: 'var(--theme-background)' }}>
      <div className="max-w-reading mx-auto px-6 py-16 page-enter">
        <Link
          href="/analysis"
          className="inline-flex items-center gap-2 text-xs font-heading tracking-wider
                     text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)]
                     transition-colors mb-12"
        >
          ← 返回分析帖列表
        </Link>

        <article className="mb-16">
          <header className="text-center mb-10">
            <span
              className="inline-block px-3 py-1 text-[10px] font-heading tracking-widest rounded-full mb-4"
              style={{
                background: 'var(--theme-decoration)',
                color: 'var(--theme-accent)',
              }}
            >
              {post.category}
            </span>
            <h1 className="font-display text-2xl font-bold text-[var(--theme-text)]">
              {post.title}
            </h1>
          </header>

          <div
            className="reading-content rounded-lg p-6 md:p-10"
            style={{
              background: 'var(--theme-paper)',
              border: '1px solid var(--theme-border)',
            }}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {post.content}
            </ReactMarkdown>
          </div>
        </article>
      </div>
    </div>
  );
}
