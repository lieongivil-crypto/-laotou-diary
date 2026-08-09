import fs from 'fs';
import path from 'path';
import type { WorkMetadata, Work, WorkListItem, ChapterInfo, Category } from './types';

const CONTENT_ROOT = path.join(process.cwd(), 'content');
const NOVEL_ROOT = path.join(CONTENT_ROOT, 'novel');

/**
 * 获取所有作品的列表（基本信息，用于卡片展示）
 */
export function getAllWorks(): WorkListItem[] {
  if (!fs.existsSync(NOVEL_ROOT)) return [];

  const dirs = fs.readdirSync(NOVEL_ROOT, { withFileTypes: true });
  const works: WorkListItem[] = [];

  for (const dir of dirs) {
    if (!dir.isDirectory()) continue;

    const metaPath = path.join(NOVEL_ROOT, dir.name, 'metadata.json');
    if (!fs.existsSync(metaPath)) continue;

    try {
      const meta: WorkMetadata = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
      works.push({
        slug: dir.name,
        title: meta.title,
        subtitle: meta.subtitle,
        cover: meta.cover,
        category: meta.category,
        cp: meta.cp,
        status: meta.status,
        words: meta.words,
        updateTime: meta.updateTime,
        readingTime: meta.readingTime,
        tags: meta.tags,
        theme: meta.theme,
        characterFocus: (meta as any).characterFocus,
        cpDirection: (meta as any).cpDirection,
        genderSwap: (meta as any).genderSwap,
        otherCPs: (meta as any).otherCPs,
      });
    } catch {
      // Skip invalid metadata
    }
  }

  // 按更新时间倒序排列
  works.sort((a, b) => new Date(b.updateTime).getTime() - new Date(a.updateTime).getTime());

  return works;
}

/**
 * 获取单个作品的完整信息
 */
export function getWork(slug: string): Work | null {
  const workDir = path.join(NOVEL_ROOT, slug);
  const metaPath = path.join(workDir, 'metadata.json');

  if (!fs.existsSync(metaPath)) return null;

  try {
    const metadata: WorkMetadata = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
    const chapters = getChapters(slug);
    return { slug, metadata, chapters };
  } catch {
    return null;
  }
}

/**
 * 获取作品的所有章节
 */
export function getChapters(slug: string): ChapterInfo[] {
  const workDir = path.join(NOVEL_ROOT, slug);
  if (!fs.existsSync(workDir)) return [];

  const files = fs.readdirSync(workDir);

  // 匹配 chapter-NN.md 格式的文件
  const chapterFiles = files
    .filter(f => /^chapter-\d+\.md$/.test(f))
    .sort((a, b) => {
      const numA = parseInt(a.match(/chapter-(\d+)\.md/)![1], 10);
      const numB = parseInt(b.match(/chapter-(\d+)\.md/)![1], 10);
      return numA - numB;
    });

  return chapterFiles.map((file, index) => {
    const num = file.match(/chapter-(\d+)\.md/)![1];
    const content = fs.readFileSync(path.join(workDir, file), 'utf-8');
    // 尝试从 Markdown 第一行提取标题
    const titleMatch = content.match(/^#\s+(.+)/m);
    const title = titleMatch ? titleMatch[1] : `第${num}章`;

    return {
      slug: `chapter-${num}`,
      title,
      order: index + 1,
    };
  });
}

/**
 * 获取章节内容（Markdown 原文）
 */
export function getChapterContent(slug: string, chapterSlug: string): string | null {
  const filePath = path.join(NOVEL_ROOT, slug, `${chapterSlug}.md`);
  if (!fs.existsSync(filePath)) return null;

  return fs.readFileSync(filePath, 'utf-8');
}

/**
 * 获取作者的话
 */
export function getAuthorNote(slug: string): string | null {
  const filePath = path.join(NOVEL_ROOT, slug, 'author-note.md');
  if (!fs.existsSync(filePath)) return null;

  return fs.readFileSync(filePath, 'utf-8');
}

/**
 * 获取所有分类及其作品数量
 */
export function getAllCategories(): Category[] {
  const works = getAllWorks();
  const categoryMap = new Map<string, number>();

  for (const work of works) {
    const cat = work.category;
    categoryMap.set(cat, (categoryMap.get(cat) || 0) + 1);
  }

  const categories: Category[] = Array.from(categoryMap.entries()).map(([key, count]) => ({
    key,
    label: key,
    count,
  }));

  return categories;
}

/**
 * 按分类获取作品列表
 */
export function getWorksByCategory(category: string): WorkListItem[] {
  const works = getAllWorks();
  if (category === '全部') return works;
  return works.filter(w => w.category === category);
}

/**
 * 随机获取一部作品
 */
export function getRandomWork(): WorkListItem | null {
  const works = getAllWorks();
  if (works.length === 0) return null;
  const index = Math.floor(Math.random() * works.length);
  return works[index];
}

/**
 * 搜索作品
 */
export function searchWorks(query: string): WorkListItem[] {
  const works = getAllWorks();
  const q = query.toLowerCase();
  return works.filter(w =>
    w.title.toLowerCase().includes(q) ||
    w.subtitle.toLowerCase().includes(q) ||
    w.cp.toLowerCase().includes(q) ||
    w.category.toLowerCase().includes(q) ||
    w.tags.some(t => t.toLowerCase().includes(q))
  );
}

/**
 * 获取所有作品的 slug（用于 SSG generateStaticParams）
 */
export function getAllWorkSlugs(): string[] {
  if (!fs.existsSync(NOVEL_ROOT)) return [];

  return fs.readdirSync(NOVEL_ROOT, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name);
}

/**
 * 获取某作品所有章节的 slug
 */
export function getAllChapterSlugs(slug: string): string[] {
  const chapters = getChapters(slug);
  return chapters.map(c => c.slug);
}
