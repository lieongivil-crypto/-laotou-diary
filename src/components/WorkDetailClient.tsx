'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Work, ThemeKey } from '@/lib/types';
import { useViewCount } from '@/lib/useViewCount';
import BookCover from '@/components/BookCover';

interface Props {
  work: Work;
  authorNoteContent: string | null;
}

/**
 * 作品详情页 — 一本书的封面感
 *
 * 每个作品都像一本精装书：
 * - 封面区：标题、作者、一句话简介
 * - 摘要区：完整简介
 * - 信息区：CP、字数、状态、标签
 * - 目录区：章节列表
 * - 作者的话
 */
export default function WorkDetailClient({ work, authorNoteContent }: Props) {
  const { metadata, chapters, slug } = work;
  const theme = (metadata.theme || 'default') as ThemeKey;
  const viewCount = useViewCount(slug);

  const formatWords = (w: number) => {
    if (w >= 10000) return `${(w / 10000).toFixed(1)} 万字`;
    if (w >= 1000) return `${(w / 1000).toFixed(1)}k 字`;
    return `${w} 字`;
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--theme-background)' }}>
      <div className="max-w-4xl mx-auto px-6 py-12 md:py-20 page-enter">
        {/* 返回 */}
        <Link
          href="/novel"
          className="inline-flex items-center gap-2 text-xs font-heading tracking-wider
                     text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)]
                     transition-colors mb-10 md:mb-16"
        >
          ← 返回作品列表
        </Link>

        {/* ========== 封面区 ========== */}
        <motion.header
          className="relative mb-16 md:mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* 封面卡片 */}
          <div
            className="relative overflow-hidden rounded-lg"
            style={{
              background: 'var(--theme-paper)',
              border: '1px solid var(--theme-border)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
            }}
          >
            {/* 顶部装饰条 */}
            <div
              className="h-1 w-full"
              style={{ background: 'var(--theme-accent)', opacity: 0.6 }}
            />

            <div className="flex flex-col md:flex-row">
              {/* 左侧：封面书影 */}
              <div className="flex-shrink-0 w-full md:w-64 lg:w-72 p-8 md:p-10 flex items-center justify-center">
                <BookCover
                  title={metadata.title}
                  category={metadata.category}
                  theme={theme}
                  cp={metadata.cp}
                />
              </div>

              {/* 右侧：作品信息 */}
              <div className="flex-1 p-6 md:p-10 flex flex-col justify-center border-l-0 md:border-l"
                   style={{ borderColor: 'var(--theme-border)' }}>
                {/* 分类标签 */}
                <div className="mb-4">
                  <span
                    className="inline-block px-3 py-1 text-[10px] font-heading tracking-widest rounded-full"
                    style={{
                      background: 'var(--theme-accent)',
                      color: '#fff',
                      opacity: 0.85,
                    }}
                  >
                    {metadata.category}
                  </span>
                  {metadata.status === '完结' && (
                    <span
                      className="inline-block ml-2 px-3 py-1 text-[10px] font-heading tracking-widest rounded-full"
                      style={{
                        background: 'var(--theme-decoration)',
                        color: 'var(--theme-accent)',
                      }}
                    >
                      {metadata.status}
                    </span>
                  )}
                </div>

                {/* 标题 */}
                <h1 className="font-display text-2xl md:text-3xl font-bold text-[var(--theme-text)] mb-3">
                  {metadata.title}
                </h1>

                {/* 一句话简介 */}
                {metadata.subtitle && (
                  <p className="font-body text-base md:text-lg text-[var(--theme-text-secondary)] italic leading-relaxed mb-6">
                    {metadata.subtitle}
                  </p>
                )}

                {/* 元信息网格 */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2 mb-6">
                  {metadata.cp && <InfoItem label="CP" value={metadata.cp} />}
                  {metadata.universe && <InfoItem label="世界观" value={metadata.universe} />}
                  <InfoItem label="字数" value={formatWords(metadata.words)} />
                  <InfoItem label="状态" value={metadata.status} />
                  <InfoItem label="阅读时间" value={metadata.readingTime} />
                  <InfoItem label="更新于" value={metadata.updateTime} />
                </div>

                {/* 标签 */}
                {metadata.tags && metadata.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {metadata.tags.map((tag: string) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 text-[10px] font-heading tracking-wide rounded-full"
                        style={{
                          background: 'var(--theme-decoration)',
                          color: 'var(--theme-accent)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.header>

        {/* ========== 摘要区 ========== */}
        {metadata.summary && (
          <motion.section
            className="max-w-2xl mx-auto mb-16"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div
              className="rounded-lg p-6 md:p-8"
              style={{
                background: 'var(--theme-paper)',
                border: '1px solid var(--theme-border)',
              }}
            >
              <p className="text-xs font-heading tracking-widest text-[var(--theme-accent)] mb-4 opacity-60 uppercase">
                简介
              </p>
              <p className="font-body text-sm md:text-base text-[var(--theme-text-secondary)] leading-relaxed whitespace-pre-line">
                {metadata.summary}
              </p>
            </div>
          </motion.section>
        )}

        {/* ========== CTA ========== */}
        {chapters.length > 0 && (
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Link
              href={`/novel/${slug}/${chapters[0].slug}`}
              className="inline-flex items-center gap-3 px-14 py-3.5 rounded-full
                         font-heading text-sm tracking-widest
                         text-white hover:opacity-90 transition-all
                         shadow-md hover:shadow-lg hover:-translate-y-0.5"
              style={{ background: 'var(--theme-accent)' }}
            >
              开始阅读
              <span className="text-lg">→</span>
            </Link>
            {chapters.length > 1 && (
              <p className="text-xs text-[var(--theme-text-secondary)] opacity-40 font-heading tracking-wide mt-3">
                共 {chapters.length} 章 · 约 {metadata.readingTime}
              </p>
            )}
            {viewCount > 0 && (
              <p className="text-xs text-[var(--theme-accent)] opacity-50 font-hand tracking-wide mt-4 italic">
                已陪你 {viewCount} 次
              </p>
            )}
          </motion.div>
        )}

        {/* ========== 目录区 ========== */}
        <motion.section
          className="max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <div className="chapter-divider">目 录</div>

          <div
            className="rounded-lg overflow-hidden"
            style={{
              background: 'var(--theme-paper)',
              border: '1px solid var(--theme-border)',
            }}
          >
            {chapters.map((chapter, index) => (
              <Link
                key={chapter.slug}
                href={`/novel/${slug}/${chapter.slug}`}
                className="flex items-center justify-between px-5 py-4 md:px-6 transition-all
                           hover:bg-[var(--theme-decoration)] group"
                style={{
                  borderBottom: index < chapters.length - 1 ? '1px solid var(--theme-border)' : 'none',
                }}
              >
                <span className="flex items-center gap-4">
                  <span
                    className="flex-shrink-0 text-xs font-heading w-7 h-7 rounded-full flex items-center justify-center
                               group-hover:scale-110 transition-transform"
                    style={{
                      background: 'var(--theme-decoration)',
                      color: 'var(--theme-accent)',
                    }}
                  >
                    {index + 1}
                  </span>
                  <span className="font-heading text-sm text-[var(--theme-text)] group-hover:text-[var(--theme-accent)] transition-colors">
                    {chapter.title}
                  </span>
                </span>
                <span className="text-xs text-[var(--theme-text-secondary)] opacity-0 group-hover:opacity-30 font-heading transition-opacity">
                  阅读 →
                </span>
              </Link>
            ))}
          </div>
        </motion.section>

        {/* ========== 作者的话 ========== */}
        {authorNoteContent && (
          <motion.section
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="chapter-divider">作者的话</div>
            <div
              className="reading-content rounded-lg p-6 md:p-8"
              style={{
                background: 'var(--theme-paper)',
                border: '1px solid var(--theme-border)',
              }}
            >
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {authorNoteContent}
              </ReactMarkdown>
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
}

/** 信息条目 */
function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-2 py-1">
      <dt className="text-[10px] font-heading tracking-wider text-[var(--theme-text-secondary)] opacity-50 flex-shrink-0">
        {label}
      </dt>
      <dd className="text-sm font-body text-[var(--theme-text)]">
        {value}
      </dd>
    </div>
  );
}
