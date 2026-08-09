'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { WorkListItem } from '@/lib/types';
import WorkCard from './WorkCard';

interface Props {
  category: string;
  works: WorkListItem[];
}

export default function CategoryPageClient({ category, works }: Props) {
  return (
    <div className="min-h-screen" style={{ background: 'var(--theme-background)' }}>
      <div className="max-w-content mx-auto px-6 py-16 page-enter">
        {/* 返回 */}
        <Link
          href="/novel"
          className="inline-flex items-center gap-2 text-xs font-heading tracking-wider
                     text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)]
                     transition-colors mb-12"
        >
          ← 返回
        </Link>

        {/* 标题 */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-heading text-2xl font-bold text-[var(--theme-text)] mb-2">
            {category}
          </h1>
          <p className="text-sm text-[var(--theme-text-secondary)] font-body">
            共 {works.length} 部作品
          </p>
        </motion.div>

        {/* 作品网格 */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {works.map(work => (
            <WorkCard key={work.slug} work={work} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
