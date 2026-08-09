import fs from 'fs';
import path from 'path';

const ANALYSIS_ROOT = path.join(process.cwd(), 'content', 'analysis');

export interface AnalysisPost {
  slug: string;
  title: string;
  category: string;
  content: string;
}

/** 获取所有分析帖列表 */
export function getAllAnalysisPosts(): AnalysisPost[] {
  const posts: AnalysisPost[] = [];

  const categories = ['character', 'cp', 'world'];
  for (const cat of categories) {
    const catDir = path.join(ANALYSIS_ROOT, cat);
    if (!fs.existsSync(catDir)) continue;

    const files = fs.readdirSync(catDir).filter(f => f.endsWith('.md'));
    for (const file of files) {
      // Skip 沈归舟 analysis
      if (file.includes('shen-guizhou')) continue;

      const content = fs.readFileSync(path.join(catDir, file), 'utf-8');
      const titleMatch = content.match(/^#\s+(.+)/m);
      const title = titleMatch ? titleMatch[1].trim() : file.replace('.md', '');

      posts.push({
        slug: file.replace('.md', ''),
        title,
        category: cat === 'character' ? '人物分析' : cat === 'cp' ? 'CP分析' : '世界观',
        content,
      });
    }
  }

  return posts;
}

/** 获取单篇分析帖 */
export function getAnalysisPost(slug: string): AnalysisPost | null {
  const categories = ['character', 'cp', 'world'];
  for (const cat of categories) {
    const filePath = path.join(ANALYSIS_ROOT, cat, `${slug}.md`);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf-8');
      const titleMatch = content.match(/^#\s+(.+)/m);
      const title = titleMatch ? titleMatch[1].trim() : slug;

      return {
        slug,
        title,
        category: cat === 'character' ? '人物分析' : cat === 'cp' ? 'CP分析' : '世界观',
        content,
      };
    }
  }

  return null;
}
