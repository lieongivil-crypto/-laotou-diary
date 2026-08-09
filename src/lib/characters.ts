export interface CharacterProfile {
  name: string;
  englishName: string;
  nickname: string;
  photo: string;
  birthDate: string;
  birthPlace: string;
  constellation: string;
  mbti: string;
  bloodType: string;
  height: string;
  group: string;
  groupDebut: string;
  position: string;
  fandomName: string;
  fandomColor: string;
  fandomColorHex: string;
  company: string;
  bio: string;
}

export const characters: Record<string, CharacterProfile> = {
  'zhang-zeyu': {
    name: '张泽禹',
    englishName: 'Zack',
    nickname: '小宝',
    photo: '/characters/zhang-zeyu.jpg',
    birthDate: '2007年4月30日',
    birthPlace: '黑龙江省哈尔滨市',
    constellation: '金牛座',
    mbti: 'ESTJ',
    bloodType: '',
    height: '180cm+',
    group: 'TOP登陆少年',
    groupDebut: '2024年8月26日',
    position: '主唱 · 全能ACE',
    fandomName: '小禹宙',
    fandomColor: '林间雪',
    fandomColorHex: '#D4E8D0',
    company: '北京时代峰峻文化艺术发展有限公司',
    bio: '张泽禹，2007年出生于哈尔滨，TF家族三代练习生，2024年以TOP登陆少年成员身份正式出道。队内担任主唱，同时擅长电吉他、Rap、舞蹈，被粉丝称为"全能ACE"。嗓音清澈有辨识度，舞台表现力强。性格沉稳理性，做事有条不紊，是团队中可靠的稳定器。',
  },
  'su-xinhao': {
    name: '苏新皓',
    englishName: 'Herry / Xinhao Su',
    nickname: '帅帅',
    photo: '/characters/su-xinhao.jpg',
    birthDate: '2007年1月12日',
    birthPlace: '重庆市',
    constellation: '摩羯座',
    mbti: 'ENTJ',
    bloodType: 'O型',
    height: '178cm',
    group: 'TOP登陆少年',
    groupDebut: '2024年8月26日',
    position: 'Dance · 全能ACE',
    fandomName: '信号灯 🚥',
    fandomColor: '山茶红',
    fandomColorHex: '#EE3F4D',
    company: '北京时代峰峻文化艺术发展有限公司',
    bio: '苏新皓，2007年出生于重庆。2018年加入TF家族成为练习生，2024年以TOP登陆少年成员身份正式出道。队内主舞担当，同时擅长唱歌、钢琴、编曲、架子鼓、魔术，是公认的全能ACE。性格热烈真挚，凡事全力以赴，对自己和舞台都有着极高的要求。',
  },
};
