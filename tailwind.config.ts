import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // 设计规范颜色
        cream: '#F5F0E8',        // 米白 — 纸张主色
        'cream-dark': '#EDE4D3', // 深米白 — hover
        'paper': '#FFFEF9',      // 纸张白 — 阅读背景
        'ink': '#2C2C2C',        // 墨色 — 正文
        'ink-light': '#5C5C5C',  // 浅墨 — 辅助文字
        'ink-muted': '#8C8C8C',  // 淡墨 — 次要信息
        // 主题色
        'wine': '#8B2E3E',       // 酒红
        'forest': '#2D5A3F',     // 墨绿
        'navy': '#2C3E6B',       // 藏蓝
        'sepia': '#C4A67A',      // 复古金
        // 功能色
        'accent': '#C4494A',     // 强调色
        'warm-gray': '#F5F2ED',  // 暖灰底色
      },
      fontFamily: {
        // 正文：宋体 (打字机/档案感)
        body: [
          '"Songti SC"',          // macOS 系统宋体
          '"STSong"',             // macOS 旧版宋体
          '"Noto Serif SC"',      // 思源宋体
          '"SimSun"',             // Windows 宋体
          '"Times New Roman"',
          'serif',
        ],
        // 标题：苹方/黑体 (档案标签感)
        heading: [
          '"PingFang SC"',
          '"Heiti SC"',
          '"Noto Sans SC"',
          '"Microsoft YaHei"',
          'sans-serif',
        ],
        // 手写/展示：楷体 (随意手写点缀)
        display: [
          '"Kaiti SC"',
          '"STKaiti"',
          '"LXGW WenKai"',
          '"Songti SC"',
          'Georgia',
          'serif',
        ],
      },
      fontSize: {
        'body': ['1rem', { lineHeight: '1.9' }],
        'body-lg': ['1.125rem', { lineHeight: '1.9' }],
        'heading-1': ['1.75rem', { lineHeight: '1.4', fontWeight: '700' }],
        'heading-2': ['1.375rem', { lineHeight: '1.5', fontWeight: '600' }],
        'heading-3': ['1.125rem', { lineHeight: '1.5', fontWeight: '600' }],
        'display': ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }],
        'caption': ['0.8125rem', { lineHeight: '1.5' }],
      },
      maxWidth: {
        'reading': '720px',   // 阅读正文最大宽度
        'content': '960px',   // 内容区最大宽度
      },
      spacing: {
        'reading-gap': '2rem', // 阅读页段落间距
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out',
        'fade-up': 'fadeUp 0.8s ease-out',
        'slow-pulse': 'slowPulse 6s ease-in-out infinite',
        'grain': 'grain 8s steps(10) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-5%, -10%)' },
          '30%': { transform: 'translate(3%, -3%)' },
          '50%': { transform: 'translate(-1%, 7%)' },
          '70%': { transform: 'translate(5%, 2%)' },
          '90%': { transform: 'translate(-3%, -5%)' },
        },
      },
      backgroundImage: {
        'paper-texture': "url('/textures/paper-light.png')",
      },
    },
  },
  plugins: [],
};

export default config;
