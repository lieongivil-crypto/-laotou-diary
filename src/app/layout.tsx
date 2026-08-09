import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import VisitorCounter from '@/components/VisitorCounter';
import GlobalControls from '@/components/GlobalControls';

export const metadata: Metadata = {
  metadataBase: new URL('https://laotou-diary.vercel.app'),
  title: {
    default: '老头日记 — 一座数字文学馆',
    template: '%s — 老头日记',
  },
  description: '一座安静的数字文学馆。ALL FOR 宝铲。收录同人文学作品，沉浸式阅读，收藏级体验。张泽禹 x 苏新皓。',
  keywords: ['老头日记', '宝铲', '同人文学', '数字文学馆', '张泽禹', '苏新皓', '在线阅读'],
  authors: [{ name: 'ImnotZoe' }],
  openGraph: {
    title: '老头日记 — 一座数字文学馆',
    description: '一座安静的数字文学馆。ALL FOR 宝铲。张泽禹 x 苏新皓。',
    type: 'website',
    locale: 'zh_CN',
    siteName: '老头日记',
  },
  twitter: {
    card: 'summary',
    title: '老头日记',
    description: '一座安静的数字文学馆。ALL FOR 宝铲。',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        {/*
          字体策略：优先系统字体，零外部依赖，确保离线可用。
          用户可自行安装 霞鹜文楷 后，正文自动使用该字体。
          - 霞鹜文楷下载：https://github.com/lxgw/LxgwWenKai
          - 安装后系统即可识别 "LXGW WenKai" 字体名
        */}
      </head>
      <body className="paper-texture min-h-screen">
        <VisitorCounter />
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
