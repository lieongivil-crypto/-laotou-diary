import { motion } from 'framer-motion';

/** 宝铲故事时间轴数据 */
const TIMELINE_DATA = [
  { year: '2018', event: '初心', desc: '两人共同进入时代峰峻，成为练习生，命运的交叉点开启。' },
  { year: '2021', event: '共振', desc: '「进化论」系列舞台，化学反应初现，第一次被注意到在聚光灯下的默契。' },
  { year: '2023', event: '磨砺', desc: '漫长的练习生岁月中，在无数次汗水与舞台考核中互相支撑。' },
  { year: '2024.08', event: '登陆', desc: '8月26日吉隆坡，最终站成团，以「TOP登陆少年」身份并肩出道。' },
  { year: '2025.05', event: '巅峰', desc: '解锁《ELLEMEN睿士》五月刊封面，属于少年的高级质感。' },
  { year: '2026', event: '沉淀', desc: '从青涩到独立，在每一个舞台上确认彼此的存在。' },
];

export default function StoryTimeline() {
  return (
    <div className="max-w-xl mx-auto py-12 px-6">
      <div className="relative border-l border-[#8B7355] border-opacity-30 ml-4">
        {TIMELINE_DATA.map((item, index) => (
          <motion.div
            key={index}
            className="mb-10 ml-8 relative"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            {/* 时间点 */}
            <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full border-2 border-[#8B7355] bg-var(--theme-background)" />

            <div className="font-heading text-[10px] tracking-widest text-[#8B7355] opacity-60 uppercase mb-1">
              {item.year}
            </div>
            <h3 className="font-display text-lg font-bold text-[var(--theme-text)] mb-2">
              {item.event}
            </h3>
            <p className="font-body text-sm text-[var(--theme-text-secondary)] leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
