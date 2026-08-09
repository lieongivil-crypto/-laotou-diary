import { characters } from '@/lib/characters';
import CharacterProfileView from '@/components/CharacterProfile';

export const metadata = {
  title: '张泽禹 — 老头日记',
  description: '张泽禹（Zack），TOP登陆少年成员，主唱·全能ACE。2007年出生于哈尔滨。',
};

export default function ZhangZeyuPage() {
  return <CharacterProfileView character={characters['zhang-zeyu']} />;
}
