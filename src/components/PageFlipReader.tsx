'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { ChapterInfo } from '@/lib/types';
import MusicToggle from './MusicToggle';

interface Props {
  title: string; content: string; chapters: ChapterInfo[];
  currentChapterSlug: string; workSlug: string; musicSrc?: string;
}

const CHARS_PER_PAGE = 350;

export default function PageFlipReader({ title, content, chapters, currentChapterSlug, workSlug, musicSrc }: Props) {
  const [pages, setPages] = useState<string[]>([]);
  const [spread, setSpread] = useState(0); // 当前跨页（0 = 第1-2页, 1 = 第3-4页...）
  const [dragging, setDragging] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [flipping, setFlipping] = useState<'forward' | 'backward' | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const startSpread = useRef(0);

  const curIdx = chapters.findIndex(c => c.slug === currentChapterSlug);
  const prevCh = curIdx > 0 ? chapters[curIdx - 1] : null;
  const nextCh = curIdx < chapters.length - 1 ? chapters[curIdx + 1] : null;

  // Split content into pages
  useEffect(() => {
    const paras = content.split(/\n\n+/).filter(p => p.trim());
    const result: string[] = [];
    let buf = '';
    for (const p of paras) {
      const test = buf ? buf + '\n\n' + p : p;
      if (test.length > CHARS_PER_PAGE && buf) { result.push(buf.trim()); buf = p; }
      else { buf = test; }
    }
    if (buf.trim()) result.push(buf.trim());
    if (result.length === 0) result.push(content);
    // Ensure even number of pages for spreads
    if (result.length % 2 !== 0) result.push('');
    setPages(result);
    setSpread(0);
  }, [content]);

  const totalSpreads = Math.ceil(pages.length / 2);
  const maxSpread = Math.max(0, totalSpreads - 1);

  // Left page = spread * 2, Right page = spread * 2 + 1
  const leftPage = pages[spread * 2];
  const rightPage = pages[spread * 2 + 1];

  // Page thickness calculations
  const pagesBefore = spread * 2;
  const pagesAfter = Math.max(0, pages.length - (spread + 1) * 2);
  const leftThickness = Math.min(pagesBefore * 0.08, 12);
  const rightThickness = Math.min(pagesAfter * 0.08, 12);

  // Finish flip
  const finishFlip = useCallback((dir: 'forward' | 'backward') => {
    setFlipping(dir);
    setDragging(false);
    setDragX(0);
    setTimeout(() => {
      if (dir === 'forward') setSpread(s => Math.min(s + 2, maxSpread));
      else setSpread(s => Math.max(s - 2, 0));
      setFlipping(null);
    }, 400);
  }, [maxSpread]);

  // Drag handlers
  const onPointerDown = (e: React.PointerEvent) => {
    if (flipping) return;
    setDragging(true);
    startX.current = e.clientX;
    startSpread.current = spread;
    setDragX(0);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging || flipping) return;
    const dx = e.clientX - startX.current;
    setDragX(dx);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragging || flipping) return;
    const dx = e.clientX - startX.current;
    const threshold = 80;
    if (dx < -threshold && spread < maxSpread) finishFlip('forward');
    else if (dx > threshold && spread > 0) finishFlip('backward');
    else { setDragging(false); setDragX(0); }
  };

  // Keyboard
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && spread < maxSpread) finishFlip('forward');
      if (e.key === 'ArrowLeft' && spread > 0) finishFlip('backward');
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [spread, maxSpread, finishFlip]);

  // Touch swipe
  const touchStart = useRef(0);
  const onTouchStart = (e: React.TouchEvent) => { touchStart.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 60) dx > 0 ? finishFlip('forward') : finishFlip('backward');
  };

  const progress = pages.length > 0 ? Math.round(((spread * 2 + 1) / pages.length) * 100) : 0;
  const flipProgress = dragging ? Math.min(Math.abs(dragX) / 200, 1) : 0;
  const isFlippingForward = flipping === 'forward' || (dragging && dragX < 0);
  const isFlippingBackward = flipping === 'backward' || (dragging && dragX > 0);

  return (
    <div className="fixed inset-0 flex flex-col select-none" style={{ background: '#D6CFC0' }}>
      {/* Top bar */}
      <header className="h-10 flex items-center justify-between px-5 flex-shrink-0 z-30 relative"
        style={{ background: '#E8E3D8', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
        <Link href={`/novel/${workSlug}`} className="text-xs font-heading tracking-wider text-[#5C5C5C] hover:text-black">← 目录</Link>
        <span className="text-xs font-heading text-[#333]">{title}</span>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-heading text-[#888]">{spread * 2 + 1}–{Math.min(spread * 2 + 2, pages.length)} / {pages.length}</span>
          {musicSrc && <MusicToggle musicSrc={musicSrc} />}
        </div>
      </header>

      {/* Book area */}
      <div className="flex-1 relative overflow-hidden"
        ref={containerRef}
        onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp}
        onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
        style={{ touchAction: 'none' }}>

        {/* Desk texture */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #EBE6DC 0%, #E0D9CC 50%, #D8D0C0 100%)' }} />

        {/* Book */}
        <div className="absolute inset-4 md:inset-8 flex items-center justify-center" style={{ perspective: '2000px' }}>
          <div className="relative w-full max-w-[960px] h-full max-h-[680px] flex">

            {/* ---- LEFT PAGE ---- */}
            <div className="flex-1 relative" style={{ transformStyle: 'preserve-3d', transformOrigin: 'right center' }}>
              {/* Page stack thickness (left edge) */}
              <div className="absolute left-0 top-1 bottom-1 rounded-l-sm"
                style={{
                  width: `${leftThickness}px`,
                  background: 'linear-gradient(to right, #C8C0B0, #E8E0D0 30%, #F5F0E5)',
                  boxShadow: 'inset -1px 0 2px rgba(0,0,0,0.04)',
                }} />

              {/* Page content */}
              {leftPage && (
                <div className="absolute inset-0 ml-[2px] rounded-sm overflow-hidden"
                  style={{
                    background: '#FBFAF5',
                    transform: isFlippingBackward ? `rotateY(${flipping ? -150 : flipProgress * -150}deg)` : 'none',
                    transition: flipping ? 'transform 0.4s ease-in-out' : 'none',
                    boxShadow: `
                      inset 2px 0 4px rgba(0,0,0,0.03),
                      -3px 0 12px rgba(0,0,0,0.04),
                      -6px 0 20px rgba(0,0,0,0.02)
                    `,
                    backfaceVisibility: 'hidden',
                  }}>
                  <div className="h-full overflow-hidden px-10 py-10">
                    <div className="reading-content text-[0.8rem] leading-[2.1] h-full overflow-y-auto" style={{ color: '#1A1A1A' }}>
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{leftPage}</ReactMarkdown>
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-8">
                    <span className="text-[9px] font-heading tracking-wider text-[#BBB]">{spread * 2 + 1}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Book spine */}
            <div className="relative w-[3px] flex-shrink-0 -mx-px z-10">
              <div className="absolute inset-y-2 w-full rounded-full"
                style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.12), rgba(0,0,0,0.04), rgba(0,0,0,0.08))' }} />
            </div>

            {/* ---- RIGHT PAGE ---- */}
            <div className="flex-1 relative" style={{ transformStyle: 'preserve-3d', transformOrigin: 'left center' }}>
              {/* Page stack thickness (right edge) */}
              <div className="absolute right-0 top-1 bottom-1 rounded-r-sm"
                style={{
                  width: `${rightThickness}px`,
                  background: 'linear-gradient(to left, #C8C0B0, #E8E0D0 30%, #F5F0E5)',
                  boxShadow: 'inset 1px 0 2px rgba(0,0,0,0.04)',
                }} />

              {/* Page content */}
              {rightPage && (
                <div className="absolute inset-0 mr-[2px] rounded-sm overflow-hidden"
                  style={{
                    background: '#FBFAF5',
                    transform: isFlippingForward ? `rotateY(${flipping ? 150 : flipProgress * 150}deg)` : 'none',
                    transition: flipping ? 'transform 0.4s ease-in-out' : 'none',
                    boxShadow: `
                      inset -2px 0 4px rgba(0,0,0,0.03),
                      3px 0 12px rgba(0,0,0,0.04),
                      6px 0 20px rgba(0,0,0,0.02)
                    `,
                    backfaceVisibility: 'hidden',
                  }}>
                  <div className="h-full overflow-hidden px-10 py-10">
                    <div className="reading-content text-[0.8rem] leading-[2.1] h-full overflow-y-auto" style={{ color: '#1A1A1A' }}>
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{rightPage}</ReactMarkdown>
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-8">
                    <span className="text-[9px] font-heading tracking-wider text-[#BBB]">{spread * 2 + 2}</span>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Drag hint */}
        {!dragging && !flipping && spread === 0 && (
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 text-center pointer-events-none animate-pulse">
            <p className="text-[11px] font-heading tracking-widest text-[#BBB]">← 左右滑动翻页 →</p>
          </div>
        )}
      </div>

      {/* Bottom bar */}
      <footer className="h-10 flex items-center justify-between px-5 flex-shrink-0 z-30"
        style={{ background: '#E8E3D8', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
        {prevCh ? <Link href={`/novel/${workSlug}/${prevCh.slug}`} className="text-[10px] font-heading tracking-wider text-[#888] hover:text-[#333]">← 上一章</Link> : <span className="text-[10px] opacity-15">← 上一章</span>}
        <span className="text-[10px] font-heading tracking-wider text-[#888]">{progress}%</span>
        {nextCh ? <Link href={`/novel/${workSlug}/${nextCh.slug}`} className="text-[10px] font-heading tracking-wider text-[#888] hover:text-[#333]">下一章 →</Link> : <span className="text-[10px] opacity-15">下一章 →</span>}
      </footer>
    </div>
  );
}
