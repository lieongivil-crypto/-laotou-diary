import Link from 'next/link';

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ background: 'var(--theme-background, #F5F0E8)' }}
    >
      <h1 className="font-display text-6xl font-bold text-[var(--theme-text)] mb-4 opacity-20">
        404
      </h1>
      <p className="font-body text-lg text-[var(--theme-text-secondary)] mb-8">
        这一页还没有故事
      </p>
      <Link
        href="/"
        className="px-8 py-2.5 rounded-full font-heading text-sm tracking-wider
                   bg-[var(--theme-text)] text-[var(--theme-paper)]
                   hover:opacity-85 transition-opacity"
      >
        返回首页
      </Link>
    </div>
  );
}
