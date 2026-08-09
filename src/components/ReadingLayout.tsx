'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { ChapterInfo, ThemeKey } from '@/lib/types';
import { useTheme } from './ThemeProvider';
import MusicToggle from './MusicToggle';
import ThemeDecor from './ThemeDecor';

interface ReadingLayoutProps {
  title: string;
  content: string;
  chapters: ChapterInfo[];
  currentChapterSlug: string;
  workSlug: string;
  musicSrc?: string;
  themeKey?: ThemeKey;
}

/**
 * 沉浸式阅读布局
 *
 * 去掉所有干扰，只保留：
 * - 顶部：返回 + 作品名 + 阅读进度
 * - 正文：700-720px 宽，一致排版
 * - 底部：上一篇 / 目录 / 下一篇
 */
export default function ReadingLayout({
  title,
  content,
  chapters,
  currentChapterSlug,
  workSlug,
  musicSrc,
  themeKey,
}: ReadingLayoutProps) {
  const [progress, setProgress] = useState(0);
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const currentIndex = chapters.findIndex(c => c.slug === currentChapterSlug);
  const prevChapter = currentIndex > 0 ? chapters[currentIndex - 1] : null;
  const nextChapter = currentIndex < chapters.length - 1 ? chapters[currentIndex + 1] : null;
  const progressPercent = chapters.length > 0
    ? Math.round(((currentIndex + 1) / chapters.length) * 100)
    : 0;

  // 阅读进度条
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(Math.min(scrollPercent, 100));

      // 向下滚动隐藏顶栏，向上滚动显示
      if (scrollTop > lastScrollY && scrollTop > 100) {
        setShowNav(false);
      } else {
        setShowNav(true);
      }
      setLastScrollY(scrollTop);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const { isDark, toggleDark } = useTheme();

  return (
    <div className={`min-h-screen ${themeKey === 'hp' ? 'hp-theme' : ''}`} style={{ background: 'var(--theme-background)' }}>
      {/* 主题装饰 */}
      {themeKey && <ThemeDecor theme={themeKey} />}
      {/* 阅读进度条 */}
      <div
        className="reading-progress"
        style={{ width: `${progress}%`, background: 'var(--theme-accent)' }}
      />

      {/* 顶部导航 */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
          showNav ? 'translate-y-0' : '-translate-y-full'
        }`}
        style={{
          background: 'var(--theme-background)',
          borderBottom: '1px solid var(--theme-border)',
        }}
      >
        <div className="max-w-reading mx-auto px-6 h-12 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href={`/novel/${workSlug}`}
              className="text-xs font-heading tracking-wider text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)] transition-colors"
            >
              ← 返回
            </Link>
            <span className="text-xs text-[var(--theme-text-secondary)] opacity-40">|</span>
            <span className="text-sm font-heading text-[var(--theme-text)] truncate max-w-[200px]">
              {title}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[var(--theme-text-secondary)] font-heading">
              {currentIndex + 1} / {chapters.length} · {progressPercent}%
            </span>
            {musicSrc && <MusicToggle musicSrc={musicSrc} />}
            <button
              onClick={toggleDark}
              className="text-sm text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)] transition-colors"
              aria-label="切换暗黑模式"
            >
              {isDark ? '☀' : '☾'}
            </button>
          </div>
        </div>
      </header>

      {/* 正文区 */}
      <main className="pt-20 pb-24">
        <article
          className="reading-content max-w-reading mx-auto px-6 md:px-8 py-12 rounded-sm"
          style={{
            background: 'var(--theme-reading-paper)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          }}
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {content}
          </ReactMarkdown>
        </article>
      </main>

      {/* 底部导航 */}
      <footer
        className="fixed bottom-0 left-0 right-0 z-50 transition-transform duration-300"
        style={{
          background: 'var(--theme-background)',
          borderTop: '1px solid var(--theme-border)',
        }}
      >
        <div className="max-w-reading mx-auto px-6 h-12 flex items-center justify-between">
          {prevChapter ? (
            <Link
              href={`/novel/${workSlug}/${prevChapter.slug}`}
              className="text-xs font-heading tracking-wider text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)] transition-colors"
            >
              ← 上一章
            </Link>
          ) : (
            <span className="text-xs text-[var(--theme-text-secondary)] opacity-30">← 上一章</span>
          )}

          <Link
            href={`/novel/${workSlug}`}
            className="text-xs font-heading tracking-wider text-[var(--theme-accent)] hover:opacity-70 transition-opacity"
          >
            目录
          </Link>

          {nextChapter ? (
            <Link
              href={`/novel/${workSlug}/${nextChapter.slug}`}
              className="text-xs font-heading tracking-wider text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)] transition-colors"
            >
              下一章 →
            </Link>
          ) : (
            <span className="text-xs text-[var(--theme-text-secondary)] opacity-30">下一章 →</span>
          )}
        </div>
      </footer>
    </div>
  );
}
