'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function MailboxPage() {
  return (
    <div className="min-h-screen py-20 px-6 text-center page-enter" style={{ background: 'var(--theme-background)' }}>
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-heading tracking-wider
                   text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)]
                   transition-colors mb-16"
      >
        ← 返回首页
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="font-display text-2xl font-bold text-[var(--theme-text)] mb-8">
          ✉️ 给老头写信
        </h1>
        <a
          href="mailto:lieongivil@gmail.com?subject=老头日记读者来信"
          className="inline-block px-10 py-4 rounded-full font-heading text-sm tracking-widest bg-[var(--theme-text)] text-[var(--theme-paper)] hover:opacity-85 transition-opacity shadow-sm"
        >
          写信到 lieongivil@gmail.com
        </a>
      </motion.div>
    </div>
  );
}
