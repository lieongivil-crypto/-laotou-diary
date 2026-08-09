'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { WorkListItem, Category } from '@/lib/types';
import WorkCard from './WorkCard';

interface Props {
  works: WorkListItem[];
  categories: Category[];
}

type ViewMode = 'choose' | 'browse' | 'category';

export default function NovelHubClient({ works, categories }: Props) {
  const [viewMode, setViewMode] = useState<ViewMode>('choose');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [randomWork, setRandomWork] = useState<WorkListItem | null>(null);
  const [showRandom, setShowRandom] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [focusFilter, setFocusFilter] = useState<string | null>(null);

  useEffect(() => {
    // 检查 URL 参数
    const params = new URLSearchParams(window.location.search);
    if (params.get('random') === '1' && works.length > 0) {
      const idx = Math.floor(Math.random() * works.length);
      setRandomWork(works[idx]);
      setShowRandom(true);
    }
  }, [works]);

  const pickRandom = () => {
    if (works.length === 0) return;
    const idx = Math.floor(Math.random() * works.length);
    setRandomWork(works[idx]);
    setShowRandom(true);
  };

  const filteredWorks = (() => {
    let result = works;
    if (focusFilter) {
      result = result.filter(w => (w as any).characterFocus === focusFilter);
    }
    if (selectedCategory && selectedCategory !== '全部') {
      result = result.filter(w => w.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(w =>
        w.title.toLowerCase().includes(q) ||
        w.subtitle.toLowerCase().includes(q) ||
        w.cp.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q) ||
        w.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    return result;
  })();

  return (
    <div className="min-h-screen" style={{ background: 'var(--theme-background)' }}>
      <div className="max-w-content mx-auto px-6 py-16 page-enter">
        {/* 返回首页 */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-heading tracking-wider
                     text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)]
                     transition-colors mb-12"
        >
          ← 返回首页
        </Link>

        {/* 选择模式 */}
        {viewMode === 'choose' && !showRandom && (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-heading text-2xl font-bold text-[var(--theme-text)] mb-3">
              今天想怎么阅读？
            </h1>
            <p className="text-sm text-[var(--theme-text-secondary)] mb-12 font-body">
              选择一种方式，开始你的阅读旅程
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-md mx-auto">
              <button
                onClick={pickRandom}
                className="group p-8 rounded-xl border text-left transition-all duration-300
                           hover:shadow-md"
                style={{
                  background: 'var(--theme-paper)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                <span className="text-3xl block mb-3">🎲</span>
                <h3 className="font-heading text-lg font-semibold text-[var(--theme-text)] mb-1">
                  随机一篇
                </h3>
                <p className="text-xs text-[var(--theme-text-secondary)] font-body">
                  让缘分替你选择今天的故事
                </p>
              </button>

              <button
                onClick={() => setViewMode('browse')}
                className="group p-8 rounded-xl border text-left transition-all duration-300
                           hover:shadow-md"
                style={{
                  background: 'var(--theme-paper)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                <span className="text-3xl block mb-3">📚</span>
                <h3 className="font-heading text-lg font-semibold text-[var(--theme-text)] mb-1">
                  自己选择
                </h3>
                <p className="text-xs text-[var(--theme-text-secondary)] font-body">
                  按分类浏览全部作品
                </p>
              </button>
            </div>
          </motion.div>
        )}

        {/* 随机推荐 */}
        {showRandom && randomWork && (
          <motion.div
            className="py-16"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-center mb-10">
              <p className="text-xs font-heading tracking-widest text-[var(--theme-text-secondary)] opacity-50 mb-2">
                今天推荐
              </p>
              <h2 className="font-display text-2xl font-bold text-[var(--theme-text)]">
                《{randomWork.title}》
              </h2>
              <p className="text-sm text-[var(--theme-text-secondary)] mt-2 font-body">
                {randomWork.subtitle}
              </p>

              <div className="flex items-center justify-center gap-4 mt-8">
                <Link
                  href={`/novel/${randomWork.slug}`}
                  className="px-8 py-2.5 rounded-full font-heading text-sm tracking-wider
                             bg-[var(--theme-text)] text-[var(--theme-paper)]
                             hover:opacity-85 transition-opacity"
                >
                  开始阅读
                </Link>
                <button
                  onClick={pickRandom}
                  className="px-6 py-2.5 rounded-full font-heading text-sm tracking-wider
                             border transition-colors hover:bg-[var(--theme-decoration)]"
                  style={{
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text-secondary)',
                  }}
                >
                  换一篇
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* 分类浏览 */}
        {viewMode === 'browse' && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* 返回选择 */}
            <button
              onClick={() => { setViewMode('choose'); setSelectedCategory(null); }}
              className="text-xs font-heading tracking-wider text-[var(--theme-text-secondary)]
                         hover:text-[var(--theme-accent)] transition-colors mb-8"
            >
              ← 返回
            </button>

            {/* 搜索框 */}
            <div className="relative mb-6">
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="搜索标题、标签、CP…"
                className="w-full px-5 py-3 rounded-full font-body text-sm text-[var(--theme-text)]
                           placeholder:text-[var(--theme-text-secondary)] placeholder:opacity-30
                           focus:outline-none transition-all"
                style={{
                  background: 'var(--theme-paper)',
                  border: '2px solid var(--theme-border)',
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-[var(--theme-text-secondary)] opacity-40 hover:opacity-70"
                >
                  ✕
                </button>
              )}
            </div>

            {/* 人物标签过滤器 */}
            <div className="flex flex-wrap gap-2 mb-4">
              <button onClick={() => setFocusFilter(null)} className={`px-3 py-1 rounded-full text-xs font-heading tracking-wider transition-all ${!focusFilter ? 'bg-[var(--theme-accent)] text-white' : 'border text-[var(--theme-text-secondary)] hover:bg-[var(--theme-decoration)]'}`} style={!focusFilter ? {} : {borderColor:'var(--theme-border)'}}>全部</button>
              <button onClick={() => setFocusFilter('single')} className={`px-3 py-1 rounded-full text-xs font-heading tracking-wider transition-all ${focusFilter==='single' ? 'bg-[var(--theme-accent)] text-white' : 'border text-[var(--theme-text-secondary)] hover:bg-[var(--theme-decoration)]'}`} style={focusFilter==='single' ? {} : {borderColor:'var(--theme-border)'}}>单人</button>
              <button onClick={() => setFocusFilter('dual')} className={`px-3 py-1 rounded-full text-xs font-heading tracking-wider transition-all ${focusFilter==='dual' ? 'bg-[var(--theme-accent)] text-white' : 'border text-[var(--theme-text-secondary)] hover:bg-[var(--theme-decoration)]'}`} style={focusFilter==='dual' ? {} : {borderColor:'var(--theme-border)'}}>双人</button>
              <button onClick={() => setFocusFilter('multi')} className={`px-3 py-1 rounded-full text-xs font-heading tracking-wider transition-all ${focusFilter==='multi' ? 'bg-[var(--theme-accent)] text-white' : 'border text-[var(--theme-text-secondary)] hover:bg-[var(--theme-decoration)]'}`} style={focusFilter==='multi' ? {} : {borderColor:'var(--theme-border)'}}>多人</button>
            </div>

            {/* 分类标签 */}
            <div className="flex flex-wrap gap-3 mb-10">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-4 py-2 rounded-full text-sm font-heading tracking-wide transition-all ${
                  !selectedCategory
                    ? 'bg-[var(--theme-text)] text-[var(--theme-paper)]'
                    : 'border text-[var(--theme-text-secondary)] hover:bg-[var(--theme-decoration)]'
                }`}
                style={!selectedCategory ? {} : { borderColor: 'var(--theme-border)' }}
              >
                全部
              </button>
              {categories.map(cat => (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-4 py-2 rounded-full text-sm font-heading tracking-wide transition-all ${
                    selectedCategory === cat.key
                      ? 'bg-[var(--theme-text)] text-[var(--theme-paper)]'
                      : 'border text-[var(--theme-text-secondary)] hover:bg-[var(--theme-decoration)]'
                  }`}
                  style={selectedCategory === cat.key ? {} : { borderColor: 'var(--theme-border)' }}
                >
                  {cat.label}
                  <span className="ml-1.5 text-xs opacity-50">{cat.count}</span>
                </button>
              ))}
            </div>

            {/* 作品卡片网格 */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredWorks.map(work => (
                <WorkCard key={work.slug} work={work} />
              ))}
            </div>

            {filteredWorks.length === 0 && (
              <p className="text-center py-20 text-[var(--theme-text-secondary)] font-body">
                暂无作品
              </p>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
