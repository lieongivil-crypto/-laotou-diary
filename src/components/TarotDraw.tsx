'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import type { WorkListItem } from '@/lib/types';
import { ALL_CARDS, type TarotCard } from '@/lib/tarot';

interface Props { works: WorkListItem[]; }

/** 洗牌：随机从所有塔罗牌中选 5 张，位置随机 */
function shuffle(works: WorkListItem[]) {
  const pool = ALL_CARDS.filter(c => works.some(w => w.slug === c.workSlug));
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 5).map((card, i) => ({
    card,
    x: (Math.random() - 0.5) * 40,
    y: (Math.random() - 0.5) * 16,
    rotate: (Math.random() - 0.5) * 8,
    id: i,
  }));
}

export default function TarotDraw({ works }: Props) {
  const [cards, setCards] = useState(() => shuffle(works));
  const [flipped, setFlipped] = useState<number | null>(null);
  const [isShuffling, setIsShuffling] = useState(false);

  const doShuffle = () => {
    if (isShuffling) return;
    setIsShuffling(true); setFlipped(null);
    let rounds = 0;
    const interval = setInterval(() => { setCards(shuffle(works)); rounds++; if (rounds >= 5) { clearInterval(interval); setIsShuffling(false); } }, 180);
  };

  const handleFlip = (id: number) => { if (isShuffling) return; setFlipped(f => f === id ? null : id); };

  const flippedCard = flipped !== null ? cards.find(c => c.id === flipped)?.card : null;
  const flippedWork = flippedCard ? works.find(w => w.slug === flippedCard.workSlug) : null;

  const cardPositions = useMemo(() => {
    const angles = [-24, -12, 0, 12, 24];
    return cards.map((c, i) => ({ ...c, angle: angles[i] }));
  }, [cards]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden"
      style={{ background: 'var(--theme-background)' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 30%, rgba(0,0,0,0.025) 0%, transparent 70%)' }} />

      <Link href="/" className="absolute top-8 left-8 text-xs font-heading tracking-wider text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)] z-10">← 返回</Link>

      <motion.div className="text-center mb-8" initial={{ opacity: 0 }}>
        <span className="text-4xl block mb-3">🃏</span>
        <h1 className="font-display text-xl font-bold text-[var(--theme-text)] mb-1">
          {flippedCard ? flippedCard.name : '塔罗一下'}
        </h1>
        <p className="text-xs text-[var(--theme-text-secondary)] opacity-40 font-hand">
          {flippedCard ? flippedCard.meaning : '静心，选一张属于你的牌'}
        </p>
      </motion.div>

      {/* 牌面区 */}
      <div className="relative h-[320px] w-full max-w-2xl flex items-center justify-center mb-8">
        <AnimatePresence mode="popLayout">
          {cardPositions.map((c) => {
            const isFlipped = flipped === c.id;
            return (
              <motion.div key={c.id} className="absolute cursor-pointer"
                style={{ left: '50%', top: '50%' }}
                initial={false}
                animate={{
                  x: `calc(-50% + ${c.x + c.angle * 6.5}px)`,
                  y: `calc(-50% + ${c.y + Math.abs(c.angle) * 6}px)`,
                  rotate: c.rotate + c.angle * 0.3,
                  scale: isFlipped ? 1.15 : 1, zIndex: isFlipped ? 20 : 1,
                  transition: { type: 'spring', stiffness: 300, damping: 25 },
                }}
                onClick={() => handleFlip(c.id)}>
                <TarotCardFace card={c.card} isFlipped={isFlipped} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* 按钮 */}
      <div className="flex items-center gap-4">
        {flippedCard && flippedWork ? (
          <>
            <Link href={`/novel/${flippedWork.slug}`} className="px-8 py-2.5 rounded-full font-heading text-sm tracking-wider text-white hover:opacity-90 shadow-sm"
              style={{ background: 'var(--theme-accent)' }}>阅读《{flippedWork.title}》</Link>
            <button onClick={doShuffle} className="px-5 py-2.5 rounded-full font-heading text-sm tracking-wider border transition-colors hover:bg-[var(--theme-decoration)]"
              style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}>重新抽牌</button>
          </>
        ) : (
          <button onClick={doShuffle} disabled={isShuffling}
            className="px-8 py-2.5 rounded-full font-heading text-sm tracking-wider text-white disabled:opacity-40"
            style={{ background: 'var(--theme-accent)' }}>{isShuffling ? '洗牌中…' : '🃏 洗牌'}</button>
        )}
      </div>

      {flippedCard && (
        <motion.div className="mt-8 text-center max-w-xs" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="text-xs font-hand text-[var(--theme-text-secondary)] opacity-50 italic leading-relaxed">
            {flippedCard.nameEn} · {flippedCard.arcana === 'major' ? '大阿卡纳' : `小阿卡纳 · ${flippedCard.suit}`}
          </p>
        </motion.div>
      )}

      <p className="mt-8 text-[10px] text-[var(--theme-text-secondary)] opacity-20 font-heading tracking-widest">每次洗牌，命运重新排列</p>
    </div>
  );
}

/** 单张塔罗牌 */
function TarotCardFace({ card, isFlipped }: { card: TarotCard; isFlipped: boolean }) {
  return (
    <div className="w-[120px] h-[172px] perspective-[800px]">
      <motion.div className="relative w-full h-full" animate={{ rotateY: isFlipped ? 180 : 0 }} transition={{ duration: 0.5 }} style={{ transformStyle: 'preserve-3d' }}>
        {/* 牌背 — 红绿渐变 + 星星 */}
        <div className="absolute inset-0 rounded-xl flex flex-col items-center justify-center overflow-hidden border-2"
          style={{ background: 'linear-gradient(160deg, #EE3F4D 0%, #D9444F 30%, #5B8C5A 70%, #4A7A49 100%)', borderColor: 'rgba(255,255,255,0.25)', boxShadow: '0 4px 18px rgba(0,0,0,0.12)', backfaceVisibility: 'hidden' }}>
          <div className="absolute inset-2.5 border border-white/12 rounded-lg" />
          <div className="absolute inset-4 border border-white/6 rounded-md" />
          <div className="relative z-10 flex flex-col items-center gap-2">
            <span className="text-white/25 text-[28px]">✦</span>
            <span className="text-white/20 text-[10px] font-heading tracking-[0.3em]">TAROT</span>
            <span className="text-white/25 text-[28px]">✦</span>
          </div>
          <span className="absolute bottom-3 text-white/15 text-[8px] font-heading tracking-[0.2em]">LAOTOU</span>
        </div>

        {/* 牌面 — 象牙白 + 塔罗信息 */}
        <div className="absolute inset-0 rounded-xl flex flex-col items-center justify-center p-3 text-center border-2"
          style={{ background: 'var(--theme-paper)', borderColor: 'var(--theme-border)', transform: 'rotateY(180deg)', backfaceVisibility: 'hidden', boxShadow: '0 4px 18px rgba(0,0,0,0.06)' }}>
          <span className="text-2xl mb-2">{card.symbol}</span>
          <h3 className="font-display text-xs font-bold text-[var(--theme-text)] leading-tight mb-1">{card.name}</h3>
          <p className="text-[8px] font-heading tracking-wider text-[var(--theme-accent)] mb-1.5">{card.nameEn}</p>
          <p className="text-[9px] text-[var(--theme-text-secondary)] opacity-50 leading-relaxed line-clamp-2 font-body">{card.meaning}</p>
          <div className="w-6 h-px mt-2" style={{ background: 'var(--theme-accent)', opacity: 0.3 }} />
          <span className="text-[7px] text-[var(--theme-text-secondary)] opacity-30 mt-1.5 font-heading tracking-wider">
            {card.arcana === 'major' ? '大阿卡纳' : '小阿卡纳'}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
