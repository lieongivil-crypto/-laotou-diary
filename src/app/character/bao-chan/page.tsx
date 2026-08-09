import { getAllWorks } from '@/lib/content';
import { characters } from '@/lib/characters';
import BaoChanClient from './BaoChanClient';

export const metadata = {
  title: '宝铲 — 老头日记',
  description: '张泽禹 × 苏新皓 · 宝铲CP专区',
};

export default function BaoChanDuoPage() {
  const allWorks = getAllWorks();
  const cpWorks = allWorks.filter(work => work.cp === '宝铲');

  return (
    <BaoChanClient
      cpWorks={cpWorks}
      zhangZeyu={characters['zhang-zeyu']}
      suXinhao={characters['su-xinhao']}
    />
  );
}
