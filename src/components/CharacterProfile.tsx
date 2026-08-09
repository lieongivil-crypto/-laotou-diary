'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { CharacterProfile } from '@/lib/characters';

interface Props {
  character: CharacterProfile;
}

export default function CharacterProfileView({ character }: Props) {
  const infoItems = [
    { label: '本名', value: character.name },
    { label: '英文名', value: character.englishName },
    { label: '昵称', value: character.nickname },
    { label: '出生', value: character.birthDate },
    { label: '籍贯', value: character.birthPlace },
    { label: '星座', value: character.constellation },
    { label: 'MBTI', value: character.mbti },
    { label: '身高', value: character.height },
    { label: '所属组合', value: character.group },
    { label: '出道日', value: character.groupDebut },
    { label: '队内定位', value: character.position },
    { label: '粉丝名', value: character.fandomName },
    { label: '应援色', value: character.fandomColor },
  ].filter(item => item.value);

  // 判断是否为张泽禹
  const isZhangZeyu = character.name === '张泽禹';

  return (
    <div className="min-h-screen" style={{ background: 'var(--theme-background)' }}>
      <div className="max-w-content mx-auto px-6 py-16 page-enter">
        {/* 返回 */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-heading tracking-wider
                     text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)]
                     transition-colors mb-12"
        >
          ← 返回首页
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* 头像 + 姓名 */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
            {/* 照片 */}
            <div
              className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden flex-shrink-0
                         border-2 shadow-sm relative"
              style={{
                borderColor: 'var(--theme-border)',
                background: 'var(--theme-decoration)',
              }}
            >
              <img
                src={character.photo}
                alt={character.name}
                className="absolute inset-0 w-full h-full object-cover rounded-full"
              />
            </div>

            {/* 姓名 + 简介 */}
            <div className="text-center md:text-left">
              <h1 className="font-display text-3xl font-bold text-[var(--theme-text)] mb-1">
                {character.name}
              </h1>
              <p className="text-sm font-heading tracking-wider mb-4 inline-block px-3 py-1 rounded-full"
                style={{ background: character.name === '张泽禹' ? '#D4E8D0' : 'rgba(238,63,77,0.12)', color: 'var(--theme-text)' }}>
                {character.englishName}
              </p>
              <p className="font-body text-sm text-[var(--theme-text-secondary)] leading-relaxed max-w-md">
                {character.bio}
              </p>
            </div>
          </div>

          {/* 分隔线 */}
          <div className="chapter-divider">Profile</div>

          {/* 信息网格 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 max-w-reading mx-auto">
            {infoItems.map((item, i) => (
              <motion.div
                key={item.label}
                className="flex items-baseline gap-4 py-2"
                style={{ borderBottom: '1px solid var(--theme-border)' }}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
              >
                <dt className="text-xs font-heading tracking-widest text-[var(--theme-text-secondary)] opacity-50 w-16 flex-shrink-0 text-right">
                  {item.label}
                </dt>
                <dd className="text-sm font-body text-[var(--theme-text)]">
                  {item.value}
                </dd>
              </motion.div>
            ))}

            {/* 应援色色块 */}
            {character.fandomColorHex && (
              <motion.div
                className="flex items-baseline gap-4 py-2"
                style={{ borderBottom: '1px solid var(--theme-border)' }}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + infoItems.length * 0.05 }}
              >
                <dt className="text-xs font-heading tracking-widest text-[var(--theme-text-secondary)] opacity-50 w-16 flex-shrink-0 text-right">
                  色值
                </dt>
                <dd className="text-sm font-body text-[var(--theme-text)] flex items-center gap-2">
                  <span
                    className="inline-block w-5 h-5 rounded-full border"
                    style={{
                      backgroundColor: character.fandomColorHex,
                      borderColor: 'var(--theme-border)',
                    }}
                  />
                  {character.fandomColorHex}
                </dd>
              </motion.div>
            )}
          </div>

          {/* 交叉链接 */}
          <div className="flex items-center justify-center gap-4 mt-10 pt-8" style={{ borderTop: '1px solid var(--theme-border)' }}>
            {isZhangZeyu ? (
              <Link href="/character/su-xinhao" className="text-xs font-heading tracking-wider text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)] transition-colors">
                查看 苏新皓 →
              </Link>
            ) : (
              <Link href="/character/zhang-zeyu" className="text-xs font-heading tracking-wider text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)] transition-colors">
                ← 查看 张泽禹
              </Link>
            )}
            <span className="text-[var(--theme-border)]">|</span>
            <Link href="/character/bao-chan" className="text-xs font-heading tracking-wider text-[var(--theme-accent)] hover:opacity-70 transition-opacity">
              📱 捡手机
            </Link>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
