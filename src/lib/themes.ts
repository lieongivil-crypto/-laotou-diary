import type { ThemeKey, ThemeConfig } from './types';

/**
 * 主题系统 — 档案美学
 *
 * 所有主题共用的基调：
 * - 象牙白纸张 + 黑色文字
 * - 极淡腮红基调
 * - 旧纸张 / 扫描件质感
 * - 各主题差异仅在于强调色的微弱偏移
 */

export const themes: Record<ThemeKey, ThemeConfig> = {
  /** 默认 — 宝铲应援色基底：山茶红 × 林间雪 */
  default: {
    name: '宝铲',
    background: '#F5F1EA',
    paper: '#FBFAF6',
    accent: '#D9444F',
    accentSecondary: '#6A7A5E',
    text: '#000000',
    textSecondary: '#000000',
    border: 'rgba(0,0,0,0.05)',
    backgroundGradient:
      'radial-gradient(ellipse at 15% 10%, rgba(217,68,79,0.025) 0%, transparent 50%), radial-gradient(ellipse at 85% 90%, rgba(106,122,94,0.02) 0%, transparent 50%)',
    decoration: 'rgba(217,68,79,0.05)',
    readingPaper: '#FCFBF8',
  },

  /** 武侠 — 墨色更浓、宣纸质感、朱砂印 */
  wuxia: {
    name: '武侠',
    background: '#F3EFE7',
    paper: '#FAF8F2',
    accent: '#A04040',
    accentSecondary: '#5C4A3A',
    text: '#000000',
    textSecondary: '#000000',
    border: 'rgba(80,50,40,0.06)',
    backgroundGradient:
      'radial-gradient(ellipse at 30% 20%, rgba(160,64,64,0.02) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(92,74,58,0.025) 0%, transparent 50%)',
    decoration: 'rgba(160,64,64,0.05)',
    readingPaper: '#FCFAF5',
  },

  /** HP — 羊皮纸、墨绿档案、低调魔法 */
  hp: {
    name: 'HP',
    background: '#F2EEE2',
    paper: '#F9F6EC',
    accent: '#3D6B4F',
    accentSecondary: '#8B7A50',
    text: '#000000',
    textSecondary: '#000000',
    border: 'rgba(50,70,40,0.06)',
    backgroundGradient:
      'radial-gradient(ellipse at 20% 20%, rgba(61,107,79,0.025) 0%, transparent 50%), radial-gradient(ellipse at 70% 70%, rgba(139,122,80,0.02) 0%, transparent 50%)',
    decoration: 'rgba(61,107,79,0.05)',
    readingPaper: '#FBFAF2',
  },

  /** 现代 — 象牙白、微温咖啡、胶片档案 */
  modern: {
    name: '现代',
    background: '#F6F3ED',
    paper: '#FCFBF7',
    accent: '#B87060',
    accentSecondary: '#8B7A6E',
    text: '#000000',
    textSecondary: '#000000',
    border: 'rgba(100,80,60,0.05)',
    backgroundGradient:
      'radial-gradient(ellipse at 40% 10%, rgba(184,112,96,0.025) 0%, transparent 50%), radial-gradient(ellipse at 60% 90%, rgba(139,122,110,0.02) 0%, transparent 50%)',
    decoration: 'rgba(184,112,96,0.05)',
    readingPaper: '#FDFCF9',
  },

  /** 赛博朋克 — 暗档案、霓虹底片 */
  cyberpunk: {
    name: '赛博朋克',
    background: '#1A1A1E',
    paper: '#22222A',
    accent: '#E07090',
    accentSecondary: '#60C8C0',
    text: '#E0DED8',
    textSecondary: '#9A9894',
    border: 'rgba(200,100,120,0.08)',
    backgroundGradient:
      'radial-gradient(ellipse at 30% 40%, rgba(224,112,144,0.04) 0%, transparent 60%), radial-gradient(ellipse at 70% 60%, rgba(96,200,192,0.03) 0%, transparent 60%)',
    decoration: 'rgba(224,112,144,0.06)',
    readingPaper: '#25252E',
  },
};

export function getTheme(themeKey: ThemeKey): ThemeConfig {
  return themes[themeKey] || themes.default;
}

export function themeToCSSVars(theme: ThemeConfig): Record<string, string> {
  return {
    '--theme-background': theme.background,
    '--theme-paper': theme.paper,
    '--theme-accent': theme.accent,
    '--theme-accent-secondary': theme.accentSecondary,
    '--theme-text': theme.text,
    '--theme-text-secondary': theme.textSecondary,
    '--theme-border': theme.border,
    '--theme-background-gradient': theme.backgroundGradient,
    '--theme-decoration': theme.decoration,
    '--theme-reading-paper': theme.readingPaper,
  };
}

export const themeLabels: Record<ThemeKey, string> = {
  default: '宝铲',
  wuxia: '武侠',
  hp: 'HP',
  modern: '现代',
  cyberpunk: '赛博朋克',
};
