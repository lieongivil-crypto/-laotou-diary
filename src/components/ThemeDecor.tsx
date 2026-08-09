import type { ThemeKey } from '@/lib/types';

interface Props { theme: ThemeKey; }

/** 每个主题的专属装饰元素 */
export default function ThemeDecor({ theme }: Props) {
  switch (theme) {
    case 'hp':
      return <HPDecor />;
    case 'wuxia':
      return <WuxiaDecor />;
    case 'modern':
      return <ModernDecor />;
    case 'cyberpunk':
      return <CyberpunkDecor />;
    default:
      return <DefaultDecor />;
  }
}

/** HP — 魔法世界：烛火、星点、羽毛笔 */
function HPDecor() {
  return (
    <>
      {/* 顶部浮动烛光 */}
      <div className="fixed top-0 left-0 right-0 h-1 z-50 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.4) 20%, rgba(212,175,55,0.2) 50%, rgba(212,175,55,0.4) 80%, transparent)' }} />
      {/* 角落魔法星点 */}
      <div className="fixed top-20 left-8 pointer-events-none text-[#D4AF37]/15 text-6xl select-none">✦</div>
      <div className="fixed top-32 right-10 pointer-events-none text-[#D4AF37]/10 text-4xl select-none">⚡</div>
      <div className="fixed bottom-24 left-12 pointer-events-none text-[#D4AF37]/10 text-5xl select-none">✦</div>
      <div className="fixed bottom-16 right-8 pointer-events-none text-[#D4AF37]/10 text-3xl select-none">⚡</div>
      {/* 左侧烛光列 */}
      <div className="fixed left-4 top-1/3 bottom-1/3 w-px pointer-events-none"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(212,175,55,0.08) 30%, rgba(212,175,55,0.04) 70%, transparent)' }} />
      {/* 右下羽毛 */}
      <div className="fixed bottom-8 right-8 pointer-events-none opacity-[0.03] select-none text-8xl rotate-12">🪶</div>
      {/* 羊皮纸纹理覆盖 */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.012]"
        style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(139,115,85,0.3) 3px, rgba(139,115,85,0.3) 4px)' }} />
    </>
  );
}

/** 武侠 — 水墨、印章、竹简 */
function WuxiaDecor() {
  return (
    <>
      {/* 印章 */}
      <div className="fixed top-6 right-6 pointer-events-none select-none opacity-[0.07]">
        <div className="w-16 h-16 border-2 border-[#8B2E3E] rounded-sm flex items-center justify-center rotate-12"
          style={{ color: '#8B2E3E' }}>
          <span className="text-[10px] font-bold tracking-widest writing-vertical">武</span>
        </div>
      </div>
      {/* 水墨远山 */}
      <div className="fixed bottom-0 left-0 right-0 h-32 pointer-events-none opacity-[0.04]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,80 Q150,20 300,60 Q450,10 600,50 Q750,5 900,40 Q1050,15 1200,55 L1200,120 L0,120 Z" fill="currentColor" className="text-[#4A3728]" />
          <path d="M0,95 Q200,50 400,80 Q600,40 800,70 Q1000,45 1200,75 L1200,120 L0,120 Z" fill="currentColor" className="text-[#8B2E3E]" opacity="0.5" />
        </svg>
      </div>
      {/* 竹节纹理 */}
      <div className="fixed left-0 top-16 bottom-16 w-[2px] pointer-events-none"
        style={{ background: 'repeating-linear-gradient(180deg, rgba(74,55,40,0.1) 0px, rgba(74,55,40,0.1) 20px, transparent 20px, transparent 40px)' }} />
      {/* 飘落墨点 */}
      <div className="fixed top-1/4 left-1/4 pointer-events-none text-[#4A3728]/[0.04] text-9xl select-none rotate-45">墨</div>
    </>
  );
}

/** 现代 — 咖啡渍、胶片颗粒、打字机 */
function ModernDecor() {
  return (
    <>
      {/* 咖啡杯渍环 */}
      <div className="fixed top-12 right-12 pointer-events-none select-none opacity-[0.04]">
        <div className="w-20 h-20 rounded-full border-[3px] border-[#8B6B5C]" />
        <div className="w-14 h-14 rounded-full border-[2px] border-[#8B6B5C] absolute top-3 left-3" />
      </div>
      {/* 打字机横线 */}
      <div className="fixed inset-x-0 top-0 h-full pointer-events-none opacity-[0.015]"
        style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(0,0,0,0.5) 27px, rgba(0,0,0,0.5) 28px)' }} />
      {/* 胶片齿孔 */}
      <div className="fixed left-2 top-0 bottom-0 w-4 pointer-events-none opacity-[0.03]"
        style={{ background: 'repeating-linear-gradient(180deg, transparent 0px, transparent 12px, #8B6B5C 12px, #8B6B5C 16px, transparent 16px, transparent 36px)' }} />
      <div className="fixed right-2 top-0 bottom-0 w-4 pointer-events-none opacity-[0.03]"
        style={{ background: 'repeating-linear-gradient(180deg, transparent 0px, transparent 12px, #8B6B5C 12px, #8B6B5C 16px, transparent 16px, transparent 36px)' }} />
      {/* 暖光 */}
      <div className="fixed bottom-0 right-0 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(196,115,78,0.04) 0%, transparent 70%)' }} />
    </>
  );
}

/** 赛博朋克 — 霓虹、格线、故障 */
function CyberpunkDecor() {
  return (
    <>
      {/* 霓虹竖线 */}
      <div className="fixed left-8 top-0 bottom-0 w-px pointer-events-none"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(224,85,140,0.15) 20%, rgba(92,224,214,0.1) 50%, rgba(224,85,140,0.15) 80%, transparent)' }} />
      <div className="fixed right-8 top-0 bottom-0 w-px pointer-events-none"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(92,224,214,0.15) 20%, rgba(224,85,140,0.1) 50%, rgba(92,224,214,0.15) 80%, transparent)' }} />
      {/* 网格 */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02]"
        style={{ backgroundImage: 'linear-gradient(rgba(92,224,214,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(92,224,214,0.3) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      {/* 故障色块 */}
      <div className="fixed top-1/3 right-0 w-32 h-1 pointer-events-none opacity-20"
        style={{ background: 'linear-gradient(90deg, transparent, #E0558C, #5CE0D6, transparent)' }} />
    </>
  );
}

/** 默认 — 极简留白 + 极淡腮红 */
function DefaultDecor() {
  return (
    <>
      <div className="fixed top-0 left-0 w-64 h-64 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(238,63,77,0.03) 0%, transparent 70%)' }} />
      <div className="fixed bottom-0 right-0 w-80 h-80 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(91,140,90,0.02) 0%, transparent 70%)' }} />
    </>
  );
}
