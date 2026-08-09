import Link from 'next/link';
import type { WorkListItem } from '@/lib/types';
import BookCover from './BookCover';

interface WorkCardProps {
  work: WorkListItem;
}

/**
 * 作品卡片
 *
 * 展示封面、标题、CP、字数、状态、简介、关键词。
 * 设计语言：书籍封面感，hover 轻微放大。
 */
export default function WorkCard({ work }: WorkCardProps) {
  const formatWords = (w: number) => {
    if (w >= 10000) return `${(w / 10000).toFixed(1)}万字`;
    return `${w}字`;
  };

  return (
    <Link href={`/novel/${work.slug}`} className="block group">
      <article className="card-hover bg-[var(--theme-paper)] rounded-lg overflow-hidden border border-[var(--theme-border)]">
        {/* 封面区 */}
        <div className="p-3 flex justify-center">
          <BookCover
            title={work.title}
            category={work.category}
            theme={work.theme}
            cp={work.cp}
          />
        </div>

        {/* 信息区 */}
        <div className="p-4">
          {/* CP + 字数 */}
          <div className="flex items-center gap-3 mb-2 text-xs text-[var(--theme-text-secondary)] font-heading tracking-wide">
            <span className="flex items-center gap-1">
              <span className="text-[10px] opacity-50">CP</span>
              {work.cp}
            </span>
            <span className="opacity-30">|</span>
            <span>{formatWords(work.words)}</span>
            <span className="opacity-30">|</span>
            <span>{work.readingTime}</span>
          </div>

          {/* 简介 */}
          <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed line-clamp-2 font-body">
            {work.subtitle}
          </p>

          {/* 分类标签 — 竖列排列 */}
          <div className="flex flex-col gap-0.5 mt-2">
            {work.characterFocus && (
              <span className="self-start px-1.5 py-0.5 text-[9px] font-heading tracking-wide rounded-full border" style={{borderColor:'var(--theme-border)',color:'var(--theme-text-secondary)'}}>
                {{single:'单人',dual:'双人',multi:'多人'}[work.characterFocus]}
              </span>
            )}
            {work.cpDirection && (
              <span className="self-start px-1.5 py-0.5 text-[9px] font-heading tracking-wide rounded-full border" style={{borderColor:'var(--theme-border)',color:'var(--theme-text-secondary)'}}>
                {{'bao-chan':'宝铲','chan-bao':'铲宝','switch':'无差'}[work.cpDirection]}
              </span>
            )}
            {work.genderSwap && work.genderSwap !== 'none' && (
              <span className="self-start px-1.5 py-0.5 text-[9px] font-heading tracking-wide rounded-full border" style={{borderColor:'var(--theme-accent)',color:'var(--theme-accent)'}}>
                {{single:'单性转',double:'双性转'}[work.genderSwap]}
              </span>
            )}
            {work.otherCPs && work.otherCPs.length > 0 && work.otherCPs.map(cp => (
              <span key={cp} className="self-start px-1.5 py-0.5 text-[9px] font-heading tracking-wide rounded-full" style={{background:'var(--theme-decoration)',color:'var(--theme-accent-secondary)'}}>
                +{cp}
              </span>
            ))}
          </div>

          {/* 关键词 */}
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {work.tags.slice(0, 3).map(tag => (
              <span
                key={tag}
                className="px-2 py-0.5 text-[10px] font-heading tracking-wide rounded-full bg-[var(--theme-decoration)] text-[var(--theme-accent)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}
