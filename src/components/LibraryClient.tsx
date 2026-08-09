'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import type { WorkListItem, Category } from '@/lib/types';
import BookCover from './BookCover';

interface Props {
  works: WorkListItem[];
  categories: Category[];
}

/** 阅读进度类型 */
interface ReadingProgress {
  [slug: string]: {
    status: 'read' | 'reading';
    lastChapter?: string;
  };
}

type ViewMode = 'grid' | 'list';
type FilterStatus = 'all' | '完结' | '连载';

export default function LibraryClient({ works, categories }: Props) {
  // 筛选状态
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // 本地存储状态
  const [readingProgress, setReadingProgress] = useState<ReadingProgress>({});
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  // 从 localStorage 加载数据
  useEffect(() => {
    try {
      const progressData = localStorage.getItem('reading-progress');
      if (progressData) {
        setReadingProgress(JSON.parse(progressData));
      }

      const favData = localStorage.getItem('favorite-books');
      if (favData) {
        setFavorites(new Set(JSON.parse(favData)));
      }
    } catch (e) {
      console.error('Failed to load localStorage data:', e);
    }
  }, []);

  // 切换阅读状态
  const toggleReadStatus = useCallback((slug: string) => {
    setReadingProgress(prev => {
      const newProgress = { ...prev };
      const current = newProgress[slug];

      if (!current || current.status === 'reading') {
        newProgress[slug] = { status: 'read' };
      } else if (current.status === 'read') {
        delete newProgress[slug];
      }

      try {
        localStorage.setItem('reading-progress', JSON.stringify(newProgress));
      } catch (e) {
        console.error('Failed to save reading progress:', e);
      }

      return newProgress;
    });
  }, []);

  // 切换收藏状态
  const toggleFavorite = useCallback((slug: string) => {
    setFavorites(prev => {
      const newFavs = new Set(prev);
      if (newFavs.has(slug)) {
        newFavs.delete(slug);
      } else {
        newFavs.add(slug);
      }

      try {
        localStorage.setItem('favorite-books', JSON.stringify([...newFavs]));
      } catch (e) {
        console.error('Failed to save favorites:', e);
      }

      return newFavs;
    });
  }, []);

  // 筛选后的作品列表
  const filteredWorks = useMemo(() => {
    let result = works;

    // 分类筛选
    if (selectedCategory !== '全部') {
      result = result.filter(w => w.category === selectedCategory);
    }

    // 状态筛选
    if (filterStatus !== 'all') {
      result = result.filter(w => w.status === filterStatus);
    }

    // 搜索筛选
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(w =>
        w.title.toLowerCase().includes(q) ||
        w.subtitle.toLowerCase().includes(q) ||
        w.cp.toLowerCase().includes(q) ||
        w.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    // 收藏筛选
    if (showFavoritesOnly) {
      result = result.filter(w => favorites.has(w.slug));
    }

    return result;
  }, [works, selectedCategory, filterStatus, searchQuery, showFavoritesOnly, favorites]);

  // 统计信息
  const stats = useMemo(() => ({
    total: works.length,
    readCount: Object.values(readingProgress).filter(p => p.status === 'read').length,
    readingCount: Object.values(readingProgress).filter(p => p.status === 'reading').length,
    favoriteCount: favorites.size,
  }), [works, readingProgress, favorites]);

  // 格式化字数
  const formatWords = (w: number) => {
    if (w >= 10000) return `${(w / 10000).toFixed(1)}万字`;
    return `${w}字`;
  };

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

        {/* 标题区 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="font-heading text-3xl font-bold text-[var(--theme-text)] mb-2">
            书架
          </h1>
          <p className="text-sm text-[var(--theme-text-secondary)] font-body">
            一座安静的数字文学馆，收藏着所有的故事
          </p>
        </motion.div>

        {/* 统计信息 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-6 mb-8 pb-6 border-b"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <div className="text-center">
            <div className="font-heading text-2xl font-bold text-[var(--theme-text)]">
              {stats.total}
            </div>
            <div className="text-xs text-[var(--theme-text-secondary)] font-body mt-1">全部作品</div>
          </div>
          <div className="text-center">
            <div className="font-heading text-2xl font-bold text-[var(--theme-accent)]">
              {stats.readCount}
            </div>
            <div className="text-xs text-[var(--theme-text-secondary)] font-body mt-1">已读完</div>
          </div>
          <div className="text-center">
            <div className="font-heading text-2xl font-bold" style={{ color: 'var(--theme-decoration)' }}>
              {stats.readingCount}
            </div>
            <div className="text-xs text-[var(--theme-text-secondary)] font-body mt-1">在读</div>
          </div>
          <div className="text-center">
            <div className="font-heading text-2xl font-bold" style={{ color: '#e8a87c' }}>
              {stats.favoriteCount}
            </div>
            <div className="text-xs text-[var(--theme-text-secondary)] font-body mt-1">收藏</div>
          </div>
        </motion.div>

        {/* 筛选栏 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-8 space-y-4"
        >
          {/* 搜索框 + 视图切换 + 收藏切换 */}
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            {/* 搜索框 */}
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="搜索标题、标签、CP…"
                className="w-full px-5 py-2.5 rounded-full font-body text-sm text-[var(--theme-text)]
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

            <div className="flex gap-2 items-center">
              {/* 视图切换 */}
              <div className="flex rounded-lg overflow-hidden border" style={{ borderColor: 'var(--theme-border)' }}>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-2 text-xs font-heading transition-all ${
                    viewMode === 'grid'
                      ? 'bg-[var(--theme-text)] text-[var(--theme-paper)]'
                      : 'bg-[var(--theme-paper)] text-[var(--theme-text-secondary)] hover:bg-[var(--theme-decoration)]'
                  }`}
                >
                  ⊞ 网格
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-3 py-2 text-xs font-heading transition-all border-l ${
                    viewMode === 'list'
                      ? 'bg-[var(--theme-text)] text-[var(--theme-paper)]'
                      : 'bg-[var(--theme-paper)] text-[var(--theme-text-secondary)] hover:bg-[var(--theme-decoration)]'
                  }`}
                  style={viewMode === 'list' ? {} : { borderColor: 'var(--theme-border)' }}
                >
                  ☰ 列表
                </button>
              </div>

              {/* 收藏切换 */}
              <button
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                className={`px-4 py-2 rounded-lg text-xs font-heading tracking-wide transition-all ${
                  showFavoritesOnly
                    ? 'bg-[#e8a87c] text-white'
                    : 'border bg-[var(--theme-paper)] text-[var(--theme-text-secondary)] hover:bg-[var(--theme-decoration)]'
                }`}
                style={!showFavoritesOnly ? { borderColor: 'var(--theme-border)' } : {}}
              >
                ♥ 收藏
              </button>
            </div>
          </div>

          {/* 分类 + 状态筛选 */}
          <div className="flex flex-wrap items-center gap-3">
            {/* 分类标签 */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory('全部')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-heading tracking-wide transition-all ${
                  selectedCategory === '全部'
                    ? 'bg-[var(--theme-text)] text-[var(--theme-paper)]'
                    : 'border bg-[var(--theme-paper)] text-[var(--theme-text-secondary)] hover:bg-[var(--theme-decoration)]'
                }`}
                style={selectedCategory === '全部' ? {} : { borderColor: 'var(--theme-border)' }}
              >
                全部
              </button>
              {categories.map(cat => (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-heading tracking-wide transition-all ${
                    selectedCategory === cat.key
                      ? 'bg-[var(--theme-text)] text-[var(--theme-paper)]'
                      : 'border bg-[var(--theme-paper)] text-[var(--theme-text-secondary)] hover:bg-[var(--theme-decoration)]'
                  }`}
                  style={selectedCategory === cat.key ? {} : { borderColor: 'var(--theme-border)' }}
                >
                  {cat.label}
                  <span className="ml-1 text-[10px] opacity-50">{cat.count}</span>
                </button>
              ))}
            </div>

            <span className="text-[var(--theme-border)] opacity-30">|</span>

            {/* 状态筛选 */}
            <div className="flex gap-2">
              {(['all', '完结', '连载'] as FilterStatus[]).map(status => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-heading tracking-wide transition-all ${
                    filterStatus === status
                      ? 'bg-[var(--theme-text)] text-[var(--theme-paper)]'
                      : 'border bg-[var(--theme-paper)] text-[var(--theme-text-secondary)] hover:bg-[var(--theme-decoration)]'
                  }`}
                  style={filterStatus === status ? {} : { borderColor: 'var(--theme-border)' }}
                >
                  {status === 'all' ? '全部状态' : status}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 书架内容区 */}
        <AnimatePresence mode="wait">
          {filteredWorks.length > 0 ? (
            <motion.div
              key={`${selectedCategory}-${filterStatus}-${viewMode}-${showFavoritesOnly}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
            >
              {/* 网格视图 - 书架效果 */}
              {viewMode === 'grid' && (
                <div
                  className="grid gap-x-6 gap-y-10"
                  style={{
                    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                  }}
                >
                  {filteredWorks.map((work, index) => {
                    const progress = readingProgress[work.slug];
                    const isFavorite = favorites.has(work.slug);

                    return (
                      <motion.div
                        key={work.slug}
                        className="book-shelf-item group relative"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.04, duration: 0.35 }}
                      >
                        {/* 书架横条 */}
                        <div
                          className="absolute -bottom-5 left-[-5%] right-[-5%] h-2 rounded-b z-0"
                          style={{
                            background: 'linear-gradient(to bottom, rgba(139, 90, 43, 0.3), rgba(101, 67, 33, 0.5))',
                            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                          }}
                        />
                        <Link href={`/novel/${work.slug}`} className="block">
                          {/* 封面容器 */}
                          <div className="relative mb-3 transform transition-transform duration-300 group-hover:-translate-y-2">
                            <BookCover
                              title={work.title}
                              category={work.category}
                              theme={work.theme}
                              cp={work.cp}
                            />

                            {/* 阅读状态标记 */}
                            {progress && (
                              <div
                                className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-[9px]
                                           font-heading tracking-wider shadow-md z-10 ${
                                  progress.status === 'read'
                                    ? 'bg-emerald-500 text-white'
                                    : 'bg-amber-500 text-white'
                                }`}
                              >
                                {progress.status === 'read' ? '已读' : '在读'}
                              </div>
                            )}

                            {/* 收藏标记 */}
                            {isFavorite && (
                              <div className="absolute top-2 left-2 text-base z-10 drop-shadow-md">
                                ♥
                              </div>
                            )}

                            {/* Hover 信息浮层 */}
                            <div
                              className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80
                                         to-transparent opacity-0 group-hover:opacity-100
                                         transition-opacity duration-300 rounded-b-sm z-10"
                            >
                              <p className="text-[10px] text-white/90 font-body line-clamp-2 leading-relaxed">
                                {work.subtitle.slice(0, 60)}...
                              </p>
                              <div className="flex items-center gap-2 mt-1.5 text-[9px] text-white/60">
                                <span>{formatWords(work.words)}</span>
                                <span>|</span>
                                <span>{work.status}</span>
                              </div>
                            </div>
                          </div>

                          {/* 标题 */}
                          <h3
                            className="font-heading text-sm font-semibold text-[var(--theme-text)]
                                       text-center truncate group-hover:text-[var(--theme-accent)]
                                       transition-colors"
                          >
                            {work.title}
                          </h3>
                          <p className="text-[11px] text-[var(--theme-text-secondary)] text-center mt-0.5 font-body">
                            {work.cp}
                          </p>
                        </Link>

                        {/* 操作按钮 */}
                        <div className="flex justify-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleReadStatus(work.slug); }}
                            className={`px-2.5 py-1 rounded-full text-[10px] font-heading tracking-wide
                                       transition-all hover:scale-105 ${
                              progress?.status === 'read'
                                        ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                                        : 'bg-[var(--theme-decoration)] text-[var(--theme-accent)] hover:opacity-80'
                                      }`}
                          >
                            {progress?.status === 'read' ? '✓ 已读' : '标记已读'}
                          </button>
                          <button
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(work.slug); }}
                            className={`px-2.5 py-1 rounded-full text-[10px] font-heading tracking-wide
                                       transition-all hover:scale-105 ${
                              isFavorite
                                        ? 'bg-orange-100 text-orange-600 hover:bg-orange-200'
                                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                                      }`}
                          >
                            {isFavorite ? '♥ 已藏' : '♡ 收藏'}
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}

              {/* 列表视图 */}
              {viewMode === 'list' && (
                <div className="space-y-3">
                  {filteredWorks.map((work, index) => {
                    const progress = readingProgress[work.slug];
                    const isFavorite = favorites.has(work.slug);

                    return (
                      <motion.div
                        key={work.slug}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03, duration: 0.3 }}
                      >
                        <Link
                          href={`/novel/${work.slug}`}
                          className="group flex gap-5 p-4 rounded-xl border transition-all duration-300
                                     hover:shadow-md"
                          style={{
                            background: 'var(--theme-paper)',
                            borderColor: 'var(--theme-border)',
                          }}
                        >
                          {/* 小封面 */}
                          <div className="flex-shrink-0 w-16 md:w-20">
                            <BookCover
                              title={work.title}
                              category={work.category}
                              theme={work.theme}
                              cp={work.cp}
                            />
                          </div>

                          {/* 信息区 */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <h3
                                  className="font-heading text-base font-semibold text-[var(--theme-text)]
                                             truncate group-hover:text-[var(--theme-accent)] transition-colors"
                                >
                                  {work.title}
                                  {progress && (
                                    <span
                                      className={`ml-2 inline-block px-1.5 py-0.5 rounded text-[9px]
                                                 font-heading tracking-wider ${
                                                   progress.status === 'read'
                                                     ? 'bg-emerald-100 text-emerald-700'
                                                     : 'bg-amber-100 text-amber-700'
                                                 }`}
                                    >
                                      {progress.status === 'read' ? '已读' : '在读'}
                                    </span>
                                  )}
                                  {isFavorite && (
                                    <span className="ml-1.5 text-orange-400 text-sm">♥</span>
                                  )}
                                </h3>
                                <p className="text-xs text-[var(--theme-text-secondary)] mt-1 font-body">
                                  {work.cp} · {work.category} · {work.status} · {formatWords(work.words)}
                                </p>
                              </div>

                              {/* 操作按钮 */}
                              <div className="flex-shrink-0 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleReadStatus(work.slug); }}
                                  className={`px-2.5 py-1 rounded text-[10px] font-heading tracking-wide
                                             transition-all ${
                                               progress?.status === 'read'
                                                 ? 'bg-emerald-100 text-emerald-700'
                                                 : 'bg-[var(--theme-decoration)] text-[var(--theme-accent)]'
                                             }`}
                                >
                                  {progress?.status === 'read' ? '✓' : '标记已读'}
                                </button>
                                <button
                                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(work.slug); }}
                                  className={`px-2.5 py-1 rounded text-[10px] font-heading tracking-wide
                                             transition-all ${
                                               isFavorite
                                                 ? 'bg-orange-100 text-orange-600'
                                                 : 'bg-gray-100 text-gray-500'
                                             }`}
                                >
                                  {isFavorite ? '♥' : '♡'}
                                </button>
                              </div>
                            </div>

                            <p className="text-sm text-[var(--theme-text-secondary)] mt-2 font-body line-clamp-2 leading-relaxed">
                              {work.subtitle}
                            </p>

                            {/* 标签 */}
                            <div className="flex flex-wrap gap-1.5 mt-2.5">
                              {work.tags.slice(0, 4).map(tag => (
                                <span
                                  key={tag}
                                  className="px-2 py-0.5 text-[10px] font-heading tracking-wide
                                             rounded-full bg-[var(--theme-decoration)] text-[var(--theme-accent)]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <div className="text-5xl mb-4 opacity-20">📚</div>
              <p className="text-[var(--theme-text-secondary)] font-body text-lg">
                暂无作品
              </p>
              <p className="text-sm text-[var(--theme-text-secondary)] opacity-60 mt-2 font-body">
                试试调整筛选条件或搜索关键词
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
