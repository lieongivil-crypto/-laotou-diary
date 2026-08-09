import { getAllWorks, getAllCategories } from '@/lib/content';
import LibraryClient from '@/components/LibraryClient';

/**
 * 书架页面 — 视觉化展示所有作品
 */
export default function LibraryPage() {
  const works = getAllWorks();
  const categories = getAllCategories();

  return <LibraryClient works={works} categories={categories} />;
}
