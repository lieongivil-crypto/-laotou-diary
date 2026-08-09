import { getAllWorks, getAllCategories } from '@/lib/content';
import HomePageClient from '@/components/HomePageClient';

export default function HomePage() {
  const works = getAllWorks();
  const categories = getAllCategories();

  // 统计数据
  const totalWorks = works.length;
  const totalWords = Math.round(works.reduce((sum, w) => sum + w.words, 0) / 10000);
  const finishedCount = works.filter(w => w.status === '完结').length;

  return (
    <HomePageClient
      works={works}
      categories={categories}
      stats={{ totalWorks, totalWords, finishedCount }}
    />
  );
}
