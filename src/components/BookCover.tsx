import type { ThemeKey } from '@/lib/types';

interface Props {
  title: string;
  category: string;
  theme?: ThemeKey;
  cp?: string;
}

/**
 * 封面 — 牛皮纸 / 笔记本样式
 * 极简：一张牛皮纸 + 标题手写体 + 分类标签
 */
export default function BookCover({ title, category, cp }: Props) {
  return (
    <div className="w-full aspect-[3/4] max-w-[200px] rounded-sm relative overflow-hidden flex flex-col items-center justify-center select-none"
      style={{
        background: '#E8DCC8',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08), inset 0 0 60px rgba(139,115,85,0.12)',
      }}>
      {/* 牛皮纸纹理 */}
      <div className="absolute inset-0 opacity-30"
        style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(139,115,85,0.15) 2px, rgba(139,115,85,0.15) 3px)' }} />
      <div className="absolute inset-0 opacity-20"
        style={{ background: 'radial-gradient(ellipse at 30% 20%, rgba(200,170,120,0.3), transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(160,130,90,0.2), transparent 60%)' }} />

      {/* 装订线孔（左侧） */}
      <div className="absolute left-2.5 top-6 bottom-6 flex flex-col justify-between">
        {[0,1,2].map(i => (
          <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(180,150,110,0.4)', boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.1)' }} />
        ))}
      </div>

      {/* 装订线 */}
      <div className="absolute left-4 top-3 bottom-3 w-px" style={{ background: 'rgba(180,150,110,0.3)' }} />

      {/* 标题区 */}
      <div className="relative z-10 text-center px-5 ml-2">
        {/* 分类标签 */}
        <span className="inline-block px-2 py-0.5 text-[8px] font-heading tracking-widest rounded-sm mb-4"
          style={{ background: 'rgba(139,115,85,0.15)', color: '#8B7355' }}>
          {category}
        </span>
        {/* 标题 */}
        <h3 className="font-display text-sm font-bold leading-snug tracking-wider"
          style={{ color: '#4A3728', fontFamily: 'Kaiti SC, STKaiti, serif' }}>
          {title}
        </h3>
        {/* 装饰横线 */}
        <div className="w-8 h-px mx-auto mt-3" style={{ background: 'rgba(139,115,85,0.3)' }} />
      </div>

      {/* CP 标注 */}
      {cp && (
        <div className="absolute bottom-3 right-3 text-[8px] font-heading tracking-widest opacity-30" style={{ color: '#8B7355' }}>
          {cp}
        </div>
      )}
    </div>
  );
}
