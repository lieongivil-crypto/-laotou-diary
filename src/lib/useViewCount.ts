'use client';

import { useEffect, useState } from 'react';

/**
 * 阅读次数追踪（localStorage）
 * 每次访问作品详情页自动 +1
 */
export function useViewCount(slug: string): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const key = `laotou-view-${slug}`;
    const stored = localStorage.getItem(key);
    const current = stored ? parseInt(stored, 10) : 0;
    const next = current + 1;
    localStorage.setItem(key, String(next));
    setCount(next);
  }, [slug]);

  return count;
}
