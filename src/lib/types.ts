/** 作品元数据 */
export interface WorkMetadata {
  title: string;
  subtitle: string;
  cover: string;
  category: string;
  cp: string;
  universe: string;
  tags: string[];
  status: '完结' | '连载' | '停更';
  words: number;
  updateTime: string;
  readingTime: string;
  summary: string;
  theme: ThemeKey;
  authorNote?: string;
  music?: string;
  characterFocus?: 'single' | 'dual' | 'multi';
  cpDirection?: 'bao-chan' | 'chan-bao' | 'switch' | null;
  genderSwap?: 'none' | 'single' | 'double';
  otherCPs?: string[];
}

/** 主题标识 */
export type ThemeKey = 'wuxia' | 'hp' | 'modern' | 'cyberpunk' | 'default';

/** 作品信息（含 slug） */
export interface Work {
  slug: string;
  metadata: WorkMetadata;
  chapters: ChapterInfo[];
}

/** 章节信息 */
export interface ChapterInfo {
  slug: string;
  title: string;
  order: number;
}

/** 作品列表项（用于卡片展示） */
export interface WorkListItem {
  slug: string;
  title: string;
  subtitle: string;
  cover: string;
  category: string;
  cp: string;
  status: string;
  words: number;
  updateTime: string;
  readingTime: string;
  tags: string[];
  theme: ThemeKey;
  characterFocus?: 'single' | 'dual' | 'multi';
  cpDirection?: 'bao-chan' | 'chan-bao' | 'switch' | null;
  genderSwap?: 'none' | 'single' | 'double';
  otherCPs?: string[];
}

/** 分类 */
export interface Category {
  key: string;
  label: string;
  count: number;
}

/** 主题配置 */
export interface ThemeConfig {
  name: string;
  /** 页面背景色 */
  background: string;
  /** 纸张/卡片背景色 */
  paper: string;
  /** 强调色 */
  accent: string;
  /** 次要强调色 */
  accentSecondary: string;
  /** 文字色 */
  text: string;
  /** 次要文字色 */
  textSecondary: string;
  /** 边框色 */
  border: string;
  /** 背景渐变 */
  backgroundGradient: string;
  /** 装饰元素颜色 */
  decoration: string;
  /** 阅读页纸张色 */
  readingPaper: string;
}
