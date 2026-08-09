'use client';

import { useState, useEffect } from 'react';

interface SavedHighlight {
  id: string;
  text: string;
  workSlug: string;
  workTitle: string;
  chapterSlug: string;
  chapterTitle: string;
  timestamp: number;
}

interface HighlightToolbarProps {
  selection: { text: string; range: Range };
  workSlug: string;
  chapterSlug: string;
  onClose: () => void;
}

/** 选中文字后浮现的工具栏 */
export function HighlightToolbar({ selection, workSlug, chapterSlug, onClose }: HighlightToolbarProps) {
  const [saved, setSaved] = useState(false);

  const handleHighlight = () => {
    const highlights = getHighlights();
    const id = `${workSlug}-${chapterSlug}-${Date.now()}`;
    highlights.push({
      id,
      text: selection.text,
      workSlug,
      workTitle: '',
      chapterSlug,
      chapterTitle: '',
      timestamp: Date.now(),
    });
    saveHighlights(highlights);
    setSaved(true);

    // Apply visual underline to selection
    const span = document.createElement('span');
    span.style.borderBottom = '2px solid var(--theme-accent)';
    span.style.background = 'rgba(238,63,77,0.08)';
    span.style.paddingBottom = '1px';
    span.textContent = selection.text;
    try {
      selection.range.deleteContents();
      selection.range.insertNode(span);
    } catch { /* selection lost */ }

    setTimeout(() => onClose(), 800);
  };

  const rect = selection.range.getBoundingClientRect();

  return (
    <div
      className="fixed z-50 flex items-center gap-1 px-2 py-1.5 rounded-lg shadow-lg animate-fade-in"
      style={{
        top: rect.top - 44,
        left: Math.max(10, rect.left + rect.width / 2 - 60),
        background: 'var(--theme-text)',
        color: 'var(--theme-paper)',
      }}
    >
      {saved ? (
        <span className="text-xs font-heading tracking-wider px-2">✓ 已划线</span>
      ) : (
        <>
          <button onClick={handleHighlight}
            className="flex items-center gap-1 px-2 py-1 rounded text-xs font-heading tracking-wider hover:opacity-70 transition-opacity">
            <span>—</span> 划线
          </button>
          <span className="opacity-20">|</span>
          <button onClick={onClose}
            className="px-2 py-1 rounded text-xs font-heading tracking-wider hover:opacity-70 transition-opacity">
            ✕
          </button>
        </>
      )}
    </div>
  );
}

/** localStorage 存取 */
const STORAGE_KEY = 'laotou-highlights';

function getHighlights(): SavedHighlight[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveHighlights(highlights: SavedHighlight[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(highlights));
  } catch { /* quota exceeded */ }
}

/** 删除单条划线 */
export function removeHighlight(id: string) {
  const highlights = getHighlights().filter(h => h.id !== id);
  saveHighlights(highlights);
}

/** 获取所有划线 */
export function getAllHighlights(): SavedHighlight[] {
  return getHighlights().sort((a, b) => b.timestamp - a.timestamp);
}

/** 渲染带划线的文本（将已存划线用下划线标记） */
export function renderHighlightedContent(content: string, workSlug: string, chapterSlug: string): string {
  const highlights = getHighlights().filter(h => h.workSlug === workSlug && h.chapterSlug === chapterSlug);
  let result = content;
  for (const h of highlights) {
    result = result.replace(
      h.text,
      `<span style="border-bottom:2px solid var(--theme-accent);background:rgba(238,63,77,0.06);padding-bottom:1px">${h.text}</span>`
    );
  }
  return result;
}
