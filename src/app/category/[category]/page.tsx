import { notFound } from 'next/navigation';
import { getAllCategories, getWorksByCategory } from '@/lib/content';
import CategoryPageClient from '@/components/CategoryPageClient';

interface Props {
  params: { category: string };
}

/**
 * 分类浏览页 — SSG
 */
export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map(cat => ({ category: cat.key }));
}

export default function CategoryPage({ params }: Props) {
  const decodedCategory = decodeURIComponent(params.category);
  const works = getWorksByCategory(decodedCategory);

  if (works.length === 0) notFound();

  return <CategoryPageClient category={decodedCategory} works={works} />;
}
