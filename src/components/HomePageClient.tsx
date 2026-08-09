'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { WorkListItem, Category } from '@/lib/types';

interface Props {
  works: WorkListItem[];
  categories: Category[];
  stats: {
    totalWorks: number;
    totalWords: number;
    finishedCount: number;
  };
}

/** 快捷入口卡片 */
const quickEntries = [
  { icon: '📖', title: '书架', desc: '按分类浏览', href: '/library' },
  { icon: '🎲', title: '随机选文', desc: '命运的选择', href: '/random' },
  { icon: '📝', title: '全部作品', desc: '完整作品列表', href: '/novel' },
  { icon: '✉️', title: '信箱', desc: '给老头写信', href: '/mailbox' },
];

/** 导航项 */
const navItems = [
  { icon: '📖', title: '同人文', desc: '全部同人作品', href: '/novel' },
  { icon: '📚', title: '书架', desc: '分类浏览', href: '/library' },
  { icon: '📝', title: '分析帖', desc: '人物 · CP · 世界观', href: '/analysis' },
  { icon: '🃏', title: '塔罗一下', desc: '大阿卡纳占卜', href: '/random' },
  { icon: '📱', title: '捡手机', desc: '宝铲聊天室', href: '/character/bao-chan' },
  { icon: '✉️', title: '信箱', desc: '给老头写信', href: '/mailbox' },
];

export default function HomePageClient({ works, categories, stats }: Props) {
  const latestWorks = works
    .filter(w => w.words > 0)
    .sort((a, b) => new Date(b.updateTime).getTime() - new Date(a.updateTime).getTime())
    .slice(0, 4);

  return (
    <div className="relative min-h-screen overflow-hidden"
      style={{ background: 'var(--theme-background, #F5F1EA)' }}
    >
      {/* 环境光：左红(铲) 右绿(宝) */}
      <div className="ambient-light" style={{ width: '500px', height: '500px', top: '15%', left: '-120px', background: '#EE3F4D', opacity: 0.25 }} />
      <div className="ambient-light" style={{ width: '500px', height: '500px', top: '15%', right: '-120px', background: '#5B8C5A', opacity: 0.25 }} />

      <main className="relative z-10 min-h-screen flex flex-col items-center px-6 py-20">
        {/* ====== Hero 标题区 ====== */}
        <motion.div className="text-center max-w-lg" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-[var(--theme-text)] mb-4 tracking-wide">
            老头日记
          </h1>
          <p className="font-body text-lg md:text-xl text-[var(--theme-accent)] leading-relaxed mb-3 tracking-wide">
            ALL FOR 宝铲
          </p>

          {/* 人物链接 */}
          <p className="font-body text-sm text-[var(--theme-text-secondary)] leading-relaxed mb-8">
            <Link href="/character/zhang-zeyu" className="hover:text-[var(--theme-accent)] transition-colors underline-offset-2 hover:underline">张泽禹</Link>
            {' '}·{' '}
            <Link href="/character/su-xinhao" className="hover:text-[var(--theme-accent)] transition-colors underline-offset-2 hover:underline">苏新皓</Link>
          </p>

          {/* 开始阅读按钮 - 增强设计 */}
          <Link
            href="/novel"
            className="group relative inline-flex items-center gap-3 px-12 py-4 rounded-full font-heading text-sm tracking-widest overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105"
            style={{
              background: 'var(--theme-text)',
              color: 'var(--theme-paper)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
            }}
          >
            <span className="relative z-10">开始阅读</span>
            <svg className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>

        {/* ====== 数据统计栏 ====== */}
        <motion.div
          className="flex items-center gap-6 md:gap-10 mt-14 px-8 py-5 rounded-2xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{
            background: 'var(--theme-paper)',
            border: '1px solid var(--theme-border)',
          }}
        >
          {[
            { value: stats.totalWorks, label: '部作品' },
            { value: stats.totalWords, label: '万字', suffix: '+' },
            { value: stats.finishedCount, label: '篇完结' },
          ].map((stat, i) => (
            <div key={stat.label} className="text-center">
              <motion.p
                className="font-display text-2xl md:text-3xl font-bold"
                style={{ color: 'var(--theme-accent)' }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.4, type: 'spring' }}
              >
                {stat.value}{stat.suffix || ''}
              </motion.p>
              <p className="font-heading text-xs text-[var(--theme-text-secondary)] mt-1 tracking-wider opacity-60">
                {stat.label}
              </p>
            </div>
          ))}
          {/* 分隔符 */}
          {[0, 1].map(i => (
            <div key={`sep-${i}`} className="w-px h-8 bg-[var(--theme-border)] opacity-40" />
          ))}
        </motion.div>

        {/* 分隔线 */}
        <motion.div className="w-24 h-px my-14" style={{ background: 'var(--theme-border)' }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5, duration: 0.6 }} />

        {/* ====== 快捷入口 4宫格 ====== */}
        <motion.section
          className="w-full max-w-lg"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="grid grid-cols-2 gap-4">
            {quickEntries.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                style={{
                  background: 'var(--theme-paper)',
                  border: '1px solid var(--theme-border)',
                }}
              >
                <span className="text-3xl block mb-3 transition-transform duration-300 group-hover:scale-110">{item.icon}</span>
                <h3 className="font-heading text-base font-semibold text-[var(--theme-text)] mb-1">{item.title}</h3>
                <p className="text-xs text-[var(--theme-text-secondary)] opacity-50 font-heading tracking-wide leading-relaxed">{item.desc}</p>
                {/* hover 底线装饰 */}
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 rounded-full transition-all duration-300 group-hover:w-2/3"
                  style={{ background: 'var(--theme-accent)' }}
                />
              </Link>
            ))}
          </div>
        </motion.section>

        {/* ====== 最新更新轮播（增强版） ====== */}
        {latestWorks.length > 0 && (
          <motion.section className="w-full max-w-2xl mt-16" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            <div className="flex items-center justify-between mb-6">
              <p className="text-xs font-heading tracking-widest text-[var(--theme-text-secondary)] opacity-40">
                最近更新
              </p>
              <Link href="/novel" className="text-xs font-heading text-[var(--theme-accent)] opacity-50 hover:opacity-100 transition-opacity tracking-wider">
                查看全部 →
              </Link>
            </div>

            {/* 横向卡片式 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {latestWorks.map((w, idx) => (
                <motion.div
                  key={w.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 + idx * 0.08, duration: 0.4 }}
                >
                  <Link
                    href={`/novel/${w.slug}`}
                    className="group block p-5 rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                    style={{
                      background: 'var(--theme-paper)',
                      border: '1px solid var(--theme-border)',
                    }}
                  >
                    {/* 卡片头部：标题 + 状态标签 */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h4 className="font-heading text-sm font-medium text-[var(--theme-text)] line-clamp-1 group-hover:text-[var(--theme-accent)] transition-colors leading-snug">
                        {w.title}
                      </h4>
                      <span
                        className="shrink-0 text-[10px] font-heading px-2 py-0.5 rounded-full tracking-wider"
                        style={{
                          background: w.status === '完结'
                            ? 'rgba(91, 140, 90, 0.12)'
                            : w.status === '连载'
                              ? 'rgba(238, 63, 77, 0.1)'
                              : 'var(--theme-decoration)',
                          color: w.status === '完结'
                            ? '#5B8C5A'
                            : w.status === '连载'
                              ? '#EE3F4D'
                              : 'var(--theme-text-secondary)',
                          opacity: w.status === '停更' ? 0.5 : 1,
                        }}
                      >
                        {w.status}
                      </span>
                    </div>

                    {/* 分类标签 + 字数/时间 */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className="text-[10px] font-heading px-2 py-0.5 rounded tracking-wider"
                        style={{
                          background: 'var(--theme-decoration)',
                          color: 'var(--theme-text-secondary)',
                          opacity: 0.7,
                        }}
                      >
                        {w.category}
                      </span>
                      <span className="text-[10px] font-heading text-[var(--theme-text-secondary)] opacity-30">
                        {w.words > 0 ? `${(w.words / 10000).toFixed(1)}万字` : ''}
                      </span>
                      <span className="text-[10px] font-heading text-[var(--theme-text-secondary)] opacity-30 ml-auto">
                        {w.updateTime}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* ====== 导航栏（增强） ====== */}
        <motion.nav
          className="grid grid-cols-3 md:grid-cols-6 gap-3 w-full max-w-2xl mt-16"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          {navItems.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col items-center gap-1.5 p-4 rounded-xl transition-all duration-300 hover:bg-[var(--theme-decoration)]"
              style={{ background: 'var(--theme-paper)' }}
            >
              <span className="text-xl transition-transform duration-300 group-hover:scale-110">{item.icon}</span>
              <span className="font-heading text-xs font-medium text-[var(--theme-text)]">{item.title}</span>
              <span className="text-[9px] text-[var(--theme-text-secondary)] opacity-40 font-heading tracking-wide leading-tight text-center px-1">{item.desc}</span>
            </Link>
          ))}
        </motion.nav>

        {/* 底部 */}
        <motion.p className="mt-16 text-xs text-[var(--theme-text-secondary)] opacity-25 font-heading tracking-widest text-center" initial={{ opacity: 0 }} animate={{ opacity: 0.25 }} transition={{ delay: 1.4, duration: 0.8 }}>
          收藏感 · 阅读仪式感 · 世界观沉浸感
        </motion.p>
      </main>
    </div>
  );
}
