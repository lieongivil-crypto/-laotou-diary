'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--theme-background)' }}>
      <div className="max-w-reading mx-auto px-6 py-20 page-enter">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-heading tracking-wider
                     text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)]
                     transition-colors mb-16"
        >
          ← 返回首页
        </Link>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-3xl font-bold text-[var(--theme-text)] mb-2">
            老头
          </h1>
          <p className="font-hand text-sm text-[var(--theme-accent)] opacity-50 italic mb-16">
            ImnotZoe
          </p>

          {/* 社交链接 */}
          <div className="space-y-6 max-w-xs mx-auto">
            {/* 微博 */}
            <a
              href="https://weibo.com/u/6596363489"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-5 py-4 rounded-lg transition-all hover:shadow-sm"
              style={{
                background: 'var(--theme-paper)',
                border: '1px solid var(--theme-border)',
              }}
            >
              <span className="font-heading text-sm text-[var(--theme-text)]">微博</span>
              <span className="text-xs text-[var(--theme-text-secondary)] opacity-60 font-body">
                @您想掏出怎样的人生
              </span>
            </a>

            {/* AO3 */}
            <a
              href="https://archiveofourown.org/users/ImnotZoe/works"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-5 py-4 rounded-lg transition-all hover:shadow-sm"
              style={{
                background: 'var(--theme-paper)',
                border: '1px solid var(--theme-border)',
              }}
            >
              <span className="font-heading text-sm text-[var(--theme-text)]">AO3</span>
              <span className="text-xs text-[var(--theme-text-secondary)] opacity-60 font-body">
                ImnotZoe
              </span>
            </a>

            {/* 豆瓣 */}
            <a
              href="https://www.douban.com/people/215118529/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-5 py-4 rounded-lg transition-all hover:shadow-sm"
              style={{
                background: 'var(--theme-paper)',
                border: '1px solid var(--theme-border)',
              }}
            >
              <span className="font-heading text-sm text-[var(--theme-text)]">豆瓣</span>
              <span className="text-xs text-[var(--theme-text-secondary)] opacity-60 font-body">
                zhen
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
