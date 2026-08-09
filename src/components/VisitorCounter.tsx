'use client';

import { useEffect, useState } from 'react';

/**
 * 全球唯一访客统计（通过 localStorage 模拟）
 * 真实网站通常使用 Umami, Umami, Cloudflare Web Analytics 或 Google Analytics
 */
export default function VisitorCounter() {
  const [count, setCount] = useState<string | null>(null);

  useEffect(() => {
    // 模拟一个持久的访客计数器（实际生产请使用 Service）
    let v = localStorage.getItem('laotou-total-visits');
    if (!v) {
      v = "1286"; // 初始基数
    }
    const nextVal = (parseInt(v) + 1).toString();
    localStorage.setItem('laotou-total-visits', nextVal);
    setCount(nextVal);
  }, []);

  if (!count) return null;

  return (
    <div className="fixed top-4 right-4 z-40 px-3 py-1 rounded-full text-[9px] font-heading tracking-widest opacity-40 hover:opacity-80 transition-opacity"
         style={{ background: 'var(--theme-paper)', border: '1px solid var(--theme-border)', color: 'var(--theme-text)' }}>
      访客：{count}
    </div>
  );
}
