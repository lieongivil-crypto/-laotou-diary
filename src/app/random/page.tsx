import { getAllWorks } from '@/lib/content';
import TarotDraw from '@/components/TarotDraw';

export const metadata = {
  title: '洗牌抽牌 — 老头日记',
};

export default function RandomPage() {
  const works = getAllWorks().filter(w => {
    // Only include works that have chapters
    try {
      const { getChapters } = require('@/lib/content');
      return getChapters(w.slug).length > 0;
    } catch {
      return false;
    }
  });

  return <TarotDraw works={works} />;
}
