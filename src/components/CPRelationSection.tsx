'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { CharacterProfile } from '@/lib/characters';
import type { WorkListItem } from '@/lib/types';

interface Props {
  character: CharacterProfile;
  partnerCharacter: CharacterProfile;
  cpWorks: WorkListItem[];
}

export default function CPRelationSection({
  character,
  partnerCharacter,
  cpWorks,
}: Props) {
  const isZhangZeyu = character.name === '张泽禹';

  // 关系说明
  const relationDescription = isZhangZeyu
    ? '在宝铲的宇宙里，张泽禹是那个总是默默守护的人。他的沉稳与苏新皓的热烈形成了最动人的对比，像月光与火焰，彼此映照。'
    : '在宝铲的宇宙里，苏新皓是那团永不熄灭的火焰。他的热烈与张泽禹的沉稳交织成最温暖的光，像夏日与清泉，相互成全。';

  // 颜色配置
  const primaryColor = isZhangZeyu ? '#534AB7' : '#5B8C5A';
  const secondaryColor = isZhangZeyu ? '#5B8C5A' : '#EE3F4D';

  return (
    <motion.div
      className="mt-16"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      {/* 标题 */}
      <div className="chapter-divider">他在宝铲里</div>

      {/* 主卡片 - 左右分栏 */}
      <div className="mt-8 rounded-2xl overflow-hidden shadow-sm" style={{ background: 'var(--theme-paper)', border: '1px solid var(--theme-border)' }}>
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* 左侧 - 当前角色 */}
          <motion.div
            className="p-8 relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${primaryColor}08, transparent)`,
              borderRight: '1px solid var(--theme-border)',
            }}
            whileHover={{ scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-display font-bold"
                  style={{ background: `${primaryColor}15`, color: primaryColor }}
                >
                  {character.name[0]}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold" style={{ color: primaryColor }}>
                    {character.name}
                  </h3>
                  <p className="text-xs font-heading tracking-wider opacity-50">
                    {character.englishName}
                  </p>
                </div>
              </div>
              <p className="font-body text-sm leading-relaxed opacity-70">
                {isZhangZeyu
                  ? '他是那个用行动说话的人，在每一个需要坚定的时刻站在那里。'
                  : '他是那个用全部热情燃烧的人，在每一个舞台上全力以赴。'}
              </p>
            </div>

            {/* 装饰圆 */}
            <div
              className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full opacity-10"
              style={{ background: primaryColor }}
            />
          </motion.div>

          {/* 右侧 - 对方角色 */}
          <motion.div
            className="p-8 relative overflow-hidden"
            style={{ background: `linear-gradient(225deg, ${secondaryColor}08, transparent)` }}
            whileHover={{ scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-display font-bold"
                  style={{ background: `${secondaryColor}15`, color: secondaryColor }}
                >
                  {partnerCharacter.name[0]}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold" style={{ color: secondaryColor }}>
                    {partnerCharacter.name}
                  </h3>
                  <p className="text-xs font-heading tracking-wider opacity-50">
                    {partnerCharacter.englishName}
                  </p>
                </div>
              </div>
              <p className="font-body text-sm leading-relaxed opacity-70">
                {isZhangZeyu
                  ? '苏新皓是那束照进他世界的光，热烈、真挚、从不掩饰自己的情感。'
                  : '张泽禹是那片让他安心的海，沉稳、可靠、永远在那里等他。'}
              </p>
            </div>

            {/* 装饰圆 */}
            <div
              className="absolute -left-6 -bottom-6 w-24 h-24 rounded-full opacity-10"
              style={{ background: secondaryColor }}
            />
          </motion.div>
        </div>

        {/* 关系说明 + 快捷链接 */}
        <div className="px-8 py-6" style={{ borderTop: '1px solid var(--theme-border)', background: 'rgba(0,0,0,0.01)' }}>
          <p className="font-hand text-sm italic text-center leading-relaxed mb-6" style={{ color: 'var(--theme-text-secondary)' }}>
            &ldquo;{relationDescription}&rdquo;
          </p>

          <div className="flex items-center justify-center gap-6 flex-wrap">
            <Link
              href={`/character/${isZhangZeyu ? 'su-xinhao' : 'zhang-zeyu'}`}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-heading tracking-wider transition-all hover:shadow-md"
              style={{
                background: `${secondaryColor}10`,
                color: secondaryColor,
                border: `1px solid ${secondaryColor}20`,
              }}
            >
              <span>{isZhangZeyu ? '→' : '←'}</span>
              查看{partnerCharacter.name}档案
              <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </Link>

            <Link
              href="/character/bao-chan"
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-heading tracking-wider transition-all hover:shadow-md"
              style={{
                background: 'var(--theme-accent-dim)',
                color: 'var(--theme-accent)',
                border: '1px solid rgba(238, 63, 77, 0.15)',
              }}
            >
              📱 进入宝铲聊天室
              <span className="opacity-0 group-hover:opacity-100 transition-opacity">✨</span>
            </Link>
          </div>
        </div>
      </div>

      {/* CP 作品推荐 */}
      {cpWorks.length > 0 && (
        <div className="mt-8">
          <h3 className="font-display text-base font-bold text-[var(--theme-text)] mb-4 text-center">
            宝铲 · 作品集
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cpWorks.map((work, index) => (
              <motion.div
                key={work.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <Link
                  href={`/novel/${work.slug}`}
                  className="group block rounded-xl overflow-hidden card-hover"
                  style={{
                    background: 'var(--theme-paper)',
                    border: '1px solid var(--theme-border)',
                  }}
                >
                  {/* 封面 */}
                  <div
                    className="aspect-[3/4] relative overflow-hidden"
                    style={{ background: index % 2 === 0 ? `${primaryColor}08` : `${secondaryColor}08` }}
                  >
                    {work.cover && (
                      <img
                        src={work.cover}
                        alt={work.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    {/* 状态标签 */}
                    <div
                      className="absolute top-3 right-3 px-2 py-1 rounded-full text-[10px] font-heading tracking-wider"
                      style={{
                        background: work.status === '完结' ? 'rgba(91, 140, 90, 0.9)' : 'rgba(238, 63, 77, 0.9)',
                        color: '#FFF',
                      }}
                    >
                      {work.status}
                    </div>
                  </div>

                  {/* 信息 */}
                  <div className="p-4">
                    <h4 className="font-heading text-sm font-medium text-[var(--theme-text)] mb-1 group-hover:text-[var(--theme-accent)] transition-colors line-clamp-1">
                      {work.title}
                    </h4>
                    <p className="font-body text-xs text-[var(--theme-text-secondary)] opacity-60 mb-2 line-clamp-1">
                      {work.subtitle}
                    </p>
                    <div className="flex items-center justify-between text-[10px] font-heading tracking-wider opacity-40">
                      <span>{work.words.toLocaleString()}字</span>
                      <span>{work.readingTime}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* 查看更多链接 */}
          <div className="text-center mt-6">
            <Link
              href="/novel"
              className="inline-flex items-center gap-2 text-xs font-heading tracking-wider text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)] transition-colors"
            >
              浏览全部宝铲作品 →
            </Link>
          </div>
        </div>
      )}
    </motion.div>
  );
}
