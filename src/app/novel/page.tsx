import { getAllWorks, getAllCategories } from '@/lib/content';
import NovelHubClient from '@/components/NovelHubClient';

/**
 * 同人文模块 — 选择阅读方式
 */
export default function NovelHubPage() {
  const works = getAllWorks();
  const categories = getAllCategories();

  return <NovelHubClient works={works} categories={categories} />;
}
