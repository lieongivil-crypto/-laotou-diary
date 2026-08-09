/** 塔罗牌系统 */

export interface TarotCard {
  id: string;
  name: string;       // 牌名（中文）
  nameEn: string;     // 英文
  arcana: 'major' | 'minor';
  suit?: 'wands' | 'cups' | 'swords' | 'pentacles';
  meaning: string;     // 正位含义
  symbol: string;      // 符号 emoji
  workSlug: string;    // 对应的作品
}

/** 大阿卡纳 22 张 → 对应 22 篇作品 */
export const MAJOR_ARCANA: TarotCard[] = [
  { id: 'fool', name: '愚者', nameEn: 'The Fool', arcana: 'major', meaning: '新的开始、冒险、无限可能', symbol: '🌟', workSlug: 'lai-ri-fang-chang' },
  { id: 'magician', name: '魔术师', nameEn: 'The Magician', arcana: 'major', meaning: '创造力、技能、意志力', symbol: '🎩', workSlug: 'di-si-mian' },
  { id: 'high-priestess', name: '女祭司', nameEn: 'The High Priestess', arcana: 'major', meaning: '直觉、神秘、潜意识', symbol: '🌙', workSlug: 'wu-sheng' },
  { id: 'empress', name: '女皇', nameEn: 'The Empress', arcana: 'major', meaning: '丰饶、母性、感官之美', symbol: '👑', workSlug: 'da-xue-nv-tong' },
  { id: 'emperor', name: '皇帝', nameEn: 'The Emperor', arcana: 'major', meaning: '权威、秩序、掌控', symbol: '🏛', workSlug: 'lao-shi-fu-fu' },
  { id: 'hierophant', name: '教皇', nameEn: 'The Hierophant', arcana: 'major', meaning: '传统、信仰、精神指引', symbol: '📿', workSlug: 'bu-ru-gui-qu' },
  { id: 'lovers', name: '恋人', nameEn: 'The Lovers', arcana: 'major', meaning: '爱、选择、结合', symbol: '💞', workSlug: 'yi-wang-jie-kong' },
  { id: 'chariot', name: '战车', nameEn: 'The Chariot', arcana: 'major', meaning: '胜利、决心、勇往直前', symbol: '⚔️', workSlug: 'feng-ao-tian-bei-hou' },
  { id: 'strength', name: '力量', nameEn: 'Strength', arcana: 'major', meaning: '内在力量、勇气、耐心', symbol: '🦁', workSlug: 'du-wu-ji' },
  { id: 'hermit', name: '隐士', nameEn: 'The Hermit', arcana: 'major', meaning: '内省、孤独、智慧', symbol: '🏔', workSlug: 'shan-cheng-lv-ke' },
  { id: 'wheel', name: '命运之轮', nameEn: 'Wheel of Fortune', arcana: 'major', meaning: '命运、转折、循环', symbol: '🎡', workSlug: 'jin-wan-bu-hui-jia' },
  { id: 'justice', name: '正义', nameEn: 'Justice', arcana: 'major', meaning: '公正、真相、因果', symbol: '⚖️', workSlug: 'ren-you-de-shi' },
  { id: 'hanged-man', name: '倒吊人', nameEn: 'The Hanged Man', arcana: 'major', meaning: '牺牲、换个角度看世界', symbol: '🙃', workSlug: 'chang-ri' },
  { id: 'death', name: '死神', nameEn: 'Death', arcana: 'major', meaning: '结束、转变、重生', symbol: '💀', workSlug: 'lao-zhang-he-wo-mama' },
  { id: 'temperance', name: '节制', nameEn: 'Temperance', arcana: 'major', meaning: '平衡、调和、耐心', symbol: '🌊', workSlug: 'kou-yu-qi' },
  { id: 'devil', name: '恶魔', nameEn: 'The Devil', arcana: 'major', meaning: '欲望、束缚、直面阴影', symbol: '😈', workSlug: 'gou-nan-nv' },
  { id: 'tower', name: '高塔', nameEn: 'The Tower', arcana: 'major', meaning: '崩塌、觉醒、重建', symbol: '🗼', workSlug: 'xin-xue-lai-chao' },
  { id: 'star', name: '星星', nameEn: 'The Star', arcana: 'major', meaning: '希望、治愈、灵感', symbol: '⭐', workSlug: 'bao-shi-jian' },
  { id: 'moon', name: '月亮', nameEn: 'The Moon', arcana: 'major', meaning: '幻象、不安、潜意识', symbol: '🌙', workSlug: 'fei-shuo-wo-lia' },
  { id: 'sun', name: '太阳', nameEn: 'The Sun', arcana: 'major', meaning: '快乐、成功、生命力', symbol: '☀️', workSlug: 'ran-fa' },
  { id: 'judgement', name: '审判', nameEn: 'Judgement', arcana: 'major', meaning: '觉醒、召唤、清算', symbol: '📯', workSlug: 'bi-zhi-ge' },
  { id: 'world', name: '世界', nameEn: 'The World', arcana: 'major', meaning: '完成、圆满、旅程终点', symbol: '🌍', workSlug: 'xiang-qin-dui' },
];

/** 小阿卡纳（权杖/圣杯/宝剑/星币 各选若干）→ 覆盖剩余作品 */
export const MINOR_ARCANA: TarotCard[] = [
  { id: 'ace-wands', name: '权杖王牌', nameEn: 'Ace of Wands', arcana: 'minor', suit: 'wands', meaning: '灵感、新行动、激情', symbol: '🔥', workSlug: 'tang-cu-rou' },
  { id: 'ace-cups', name: '圣杯王牌', nameEn: 'Ace of Cups', arcana: 'minor', suit: 'cups', meaning: '新感情、直觉、丰盈', symbol: '💧', workSlug: 'wu-ai-wu-hen' },
  { id: 'ace-swords', name: '宝剑王牌', nameEn: 'Ace of Swords', arcana: 'minor', suit: 'swords', meaning: '清晰的思维、突破、真理', symbol: '⚡', workSlug: 'bao-bu-zhi-yao' },
  { id: 'ace-pentacles', name: '星币王牌', nameEn: 'Ace of Pentacles', arcana: 'minor', suit: 'pentacles', meaning: '新的机会、物质丰盛', symbol: '🪙', workSlug: 'nian-shao-you-wei' },
  { id: 'knight-wands', name: '权杖骑士', nameEn: 'Knight of Wands', arcana: 'minor', suit: 'wands', meaning: '冒险、冲动、追逐', symbol: '🏇', workSlug: 'xiao-tou-ri-ji' },
  { id: 'queen-cups', name: '圣杯皇后', nameEn: 'Queen of Cups', arcana: 'minor', suit: 'cups', meaning: '同理心、温柔、直觉力', symbol: '👸', workSlug: 'jian-guo-yi-hou-bu-xu-cheng-jing' },
];

export const ALL_CARDS = [...MAJOR_ARCANA, ...MINOR_ARCANA];
