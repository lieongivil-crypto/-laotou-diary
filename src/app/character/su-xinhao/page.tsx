import { characters } from '@/lib/characters';
import CharacterProfileView from '@/components/CharacterProfile';

export const metadata = {
  title: '苏新皓 — 老头日记',
  description: '苏新皓（Herry），TOP登陆少年成员，Dance·全能ACE。2007年出生于河南开封，重庆长大。',
};

export default function SuXinhaoPage() {
  return <CharacterProfileView character={characters['su-xinhao']} />;
}
