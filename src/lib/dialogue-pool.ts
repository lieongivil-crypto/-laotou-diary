/** 每篇作品对应的 AI 对话池 —— 以完整对话轮次为单位 */

export interface DialogueLine {
  from: 'bao' | 'chan';
  text: string;
}

interface WorkDialogue {
  slug: string;
  title: string;
  /** 每组是一个完整的小对话（2~5轮），有起承转合 */
  exchanges: DialogueLine[][];
}

export const WORK_DIALOGUES: WorkDialogue[] = [
  {
    slug: 'yi-wang-jie-kong',
    title: '一忘皆空',
    exchanges: [
      [
        { from: 'chan', text: '你第一次在天文台看见我的时候，在想什么' },
        { from: 'bao', text: '在想这个红头发的斯莱特林怎么这么吵' },
        { from: 'chan', text: '那你后来为什么又理我了' },
        { from: 'bao', text: '因为你施了Lumos。在漆黑一片里，你是唯一的光' },
      ],
      [
        { from: 'chan', text: '分院帽本来要把我分到格兰芬多' },
        { from: 'bao', text: '什么？你为什么不去' },
        { from: 'chan', text: '因为我的家族。他们不会允许一个格兰芬多的继承人' },
        { from: 'bao', text: '所以你选择了斯莱特林。选择了一个别人眼中的反派身份' },
        { from: 'chan', text: '斯莱特林绝不代表邪恶。分院帽说的。现在我信了' },
      ],
      [
        { from: 'chan', text: '你知道魁地奇球场那天我在想什么吗' },
        { from: 'bao', text: '想抓住金色飞贼？' },
        { from: 'chan', text: '不。我在想，这个人垫在我下面，他的手臂一定很疼' },
        { from: 'bao', text: '不疼。至少没有失去你的那种疼' },
      ],
      [
        { from: 'bao', text: '迷情剂的味道。草地、泥土、兰花' },
        { from: 'chan', text: '你配过很多次？' },
        { from: 'bao', text: '每一次魔药课。每一次都是这个味道。我一直不知道为什么' },
        { from: 'chan', text: '现在你知道了' },
        { from: 'bao', text: '嗯。因为从魁地奇球场那天起，我就爱上你了' },
      ],
      [
        { from: 'chan', text: '如果有一天我必须离开你。请你忘了我' },
        { from: 'bao', text: '没有如果' },
        { from: 'chan', text: 'Zack——' },
        { from: 'bao', text: '你去哪我就去哪。斯莱特林也好，食死徒也好。没有如果' },
      ],
      [
        { from: 'chan', text: 'Obliviate' },
        { from: 'bao', text: '我看见你泪流满面。然后一切都碎了' },
        { from: 'chan', text: '对不起。我只有这个办法能保护你' },
        { from: 'bao', text: '你错了。你忘了一件事——身体记得' },
        { from: 'chan', text: '记得什么' },
        { from: 'bao', text: '记得爱你' },
      ],
      [
        { from: 'bao', text: '霍格莫德下雪了' },
        { from: 'chan', text: '跟你家乡的雪比呢' },
        { from: 'bao', text: '哈尔滨的雪更大。更冷。但是更让人想回家' },
        { from: 'chan', text: '那你为什么每年冬天都留在霍格沃茨' },
        { from: 'bao', text: '因为你在这里。你在的地方就是我想回的家' },
      ],
      [
        { from: 'chan', text: '三把扫帚的黄油啤酒。你嘴唇上有泡沫' },
        { from: 'bao', text: '然后你帮我擦掉了' },
        { from: 'chan', text: '然后我们同时愣住了' },
        { from: 'bao', text: '然后你握住了我的手腕' },
        { from: 'chan', text: '然后我觉得万籁俱寂' },
      ],
    ],
  },
  {
    slug: 'jin-wan-bu-hui-jia',
    title: '今晚不回家',
    exchanges: [
      [
        { from: 'chan', text: '你什么时候发现的' },
        { from: 'bao', text: '朱志鑫忽然不闹了。这不正常' },
        { from: 'chan', text: '张极最近也不怎么来找我了。我还以为是好事' },
        { from: 'bao', text: '所以你第一个想到的是来找我' },
        { from: 'chan', text: '对。我也不知道为什么' },
      ],
      [
        { from: 'bao', text: '我们现在是什么关系' },
        { from: 'chan', text: '你先占据主动权。你说' },
        { from: 'bao', text: '我不知道。我只知道今晚不想回家' },
        { from: 'chan', text: '那就不回' },
      ],
      [
        { from: 'bao', text: '我妈问我们过年回不回去' },
        { from: 'chan', text: '我们？你跟你妈说了' },
        { from: 'bao', text: '没说。但她看出来了。她问那个人是谁' },
        { from: 'chan', text: '你怎么回的' },
        { from: 'bao', text: '我说是个很犟的人。但我想带他过年' },
      ],
      [
        { from: 'chan', text: '你爸爸什么都没说。但他给我盛了最多菜' },
        { from: 'bao', text: '酱大骨。他做的。东北待客的最高礼仪' },
        { from: 'chan', text: '我跟他说我做金融的' },
        { from: 'bao', text: '他不信。但他说你面善。说这孩子肯定对你好' },
      ],
      [
        { from: 'chan', text: '你小时候就睡这张床？' },
        { from: 'bao', text: '从小宝睡成大宝。现在分你一半' },
        { from: 'chan', text: '太小了' },
        { from: 'bao', text: '那你就靠过来一点。面对面' },
        { from: 'chan', text: '你呼吸很均匀。你没睡着' },
        { from: 'bao', text: '我睡不着。你在旁边我怎么睡得着' },
      ],
      [
        { from: 'bao', text: '你说能指和所指是任意的，什么意思' },
        { from: 'chan', text: '就是文字的发音和意思之间没有必然联系' },
        { from: 'bao', text: '所以"我爱你"也可以表示别的意思？' },
        { from: 'chan', text: '理论上是的。但实际上，当我跟你说这三个字的时候，它只有一种意思' },
      ],
      [
        { from: 'chan', text: '你脸上全是水' },
        { from: 'bao', text: '不是雨。我们在屋里' },
        { from: 'chan', text: '你哭了' },
        { from: 'bao', text: '我没有。我只是——' },
        { from: 'chan', text: '我也是。我也很怕。但我不想回去了' },
      ],
    ],
  },
  {
    slug: 'du-wu-ji',
    title: '度无极',
    exchanges: [
      [
        { from: 'bao', text: '你见过冬日的沙漠吗' },
        { from: 'chan', text: '没有。但我见过你拍的照片。鸣沙山' },
        { from: 'bao', text: '风夹着雪往人脸上拍。但在最高处，整片沙漠都活了' },
        { from: 'chan', text: '你一个人去的' },
        { from: 'bao', text: '有些地方只能一个人去。然后再讲给对的人听' },
      ],
      [
        { from: 'bao', text: '六度。布施、持戒、忍辱、精进、禅定、般若' },
        { from: 'chan', text: '你修到哪一度了' },
        { from: 'bao', text: '忍辱' },
        { from: 'chan', text: '忍什么' },
        { from: 'bao', text: '忍不去见你。但这一次，我失败了' },
      ],
      [
        { from: 'chan', text: '你照片里那个男人。他手里拿着花' },
        { from: 'bao', text: '他像一把失去了箭的弓。很彷徨' },
        { from: 'chan', text: '像你吗' },
        { from: 'bao', text: '像。在没遇到你之前，我就是那把弓' },
        { from: 'chan', text: '现在呢' },
        { from: 'bao', text: '有箭了' },
      ],
    ],
  },
  {
    slug: 'shan-cheng-lv-ke',
    title: '山城旅客',
    exchanges: [
      [
        { from: 'chan', text: '你的吉他放在背包里多久了' },
        { from: 'bao', text: '从退伍到现在' },
        { from: 'chan', text: '弦松了吗' },
        { from: 'bao', text: '松了。但有人碰过之后，好像又紧了' },
      ],
      [
        { from: 'bao', text: '没找着工作就回东北。下周就是最后期限' },
        { from: 'chan', text: '那你想回去吗' },
        { from: 'bao', text: '不想。我想留在重庆' },
        { from: 'chan', text: '因为这里的火锅？' },
        { from: 'bao', text: '因为这里有一个人。还不知道他的名字，但想为他写一首歌' },
      ],
      [
        { from: 'chan', text: '这张唱片我听了三百遍' },
        { from: 'bao', text: '有什么感想' },
        { from: 'chan', text: '每次听，都觉得像在跟写歌的人面对面' },
        { from: 'bao', text: '那你听到什么了' },
        { from: 'chan', text: '我听到他在说：留下来。所以我就留下了' },
      ],
    ],
  },
  {
    slug: 'lao-shi-fu-fu',
    title: '老式夫夫那些事儿',
    exchanges: [
      [
        { from: 'bao', text: '年轻人。茶需慢慢摇，心急则味散' },
        { from: 'chan', text: '你又拿你那搪瓷缸忽悠人了' },
        { from: 'bao', text: '不忽悠。这茶叶是你买的，凤凰单丛，老枞' },
        { from: 'chan', text: '你怎么知道是我买的' },
        { from: 'bao', text: '除了你，谁会给我买这么好的茶' },
      ],
      [
        { from: 'chan', text: '那几双玉桂狗袜子你到底要穿到什么时候' },
        { from: 'bao', text: '穿到破为止。谁让你从批发市场买的' },
        { from: 'chan', text: '你为我买名牌鞋，我为你买地摊袜。扯平了' },
        { from: 'bao', text: '不平。我欠你的太多了' },
      ],
      [
        { from: 'chan', text: '那两个年轻人说我们不搭' },
        { from: 'bao', text: '不搭就不搭。我又不是跟她们过日子' },
        { from: 'chan', text: '那你跟谁过' },
        { from: 'bao', text: '跟那个开德系车、非有机不买、但穿玉桂狗袜子的领导' },
      ],
    ],
  },
  {
    slug: 'lai-ri-fang-chang',
    title: '来日方长',
    exchanges: [
      [
        { from: 'bao', text: '还没祝你出道快乐' },
        { from: 'chan', text: '你怎么不说"也"' },
        { from: 'bao', text: '说"也"的话，那瓶水就是顺便了' },
        { from: 'chan', text: '难道不是？' },
        { from: 'bao', text: '不是。是专门。是想了很久才决定多买的那一瓶' },
      ],
      [
        { from: 'chan', text: '马来西亚的八月很热' },
        { from: 'bao', text: '但你在舞台上像在发光' },
        { from: 'chan', text: '你一直在看我？' },
        { from: 'bao', text: '从头到尾。每一场彩排。每一个节目。每一次你躺在地上的时候' },
      ],
    ],
  },
  {
    slug: 'di-si-mian',
    title: '第四面墙',
    exchanges: [
      [
        { from: 'chan', text: '导演说我今天NG太多次了' },
        { from: 'bao', text: '为什么。台词记不住？' },
        { from: 'chan', text: '是因为镜头在拍我，我在想你' },
        { from: 'bao', text: '那就别想。演完再说' },
        { from: 'chan', text: '不行。控制不了。你坐在监视器后面，我连走路都不会了' },
      ],
      [
        { from: 'bao', text: '第四面墙破了怎么办' },
        { from: 'chan', text: '那就不演了。观众看见的是角色，你看见的是我' },
        { from: 'bao', text: '你怎么知道我在看你' },
        { from: 'chan', text: '因为我也在看你。隔着那堵不存在的墙' },
      ],
    ],
  },
  {
    slug: 'chang-ri',
    title: '长日将至',
    exchanges: [
      [
        { from: 'bao', text: '长日将至。你知道下一句是什么吗' },
        { from: 'chan', text: '我知道。长夜漫漫' },
        { from: 'bao', text: '那你怕不怕' },
        { from: 'chan', text: '不怕。你坐在对面的时候，天从来没有黑过' },
      ],
      [
        { from: 'chan', text: '你今天写歌写了多久' },
        { from: 'bao', text: '从下午到凌晨。没停过' },
        { from: 'chan', text: '我在对面的咖啡馆坐了同样久' },
        { from: 'bao', text: '你为什么不进来' },
        { from: 'chan', text: '不想打断你。而且从窗外看你写歌的样子，够我看一辈子' },
      ],
    ],
  },
  {
    slug: 'xin-xue-lai-chao',
    title: '起初只是一场心血来潮的视奸',
    exchanges: [
      [
        { from: 'chan', text: '我存了你所有的ig和抖音。像个变态' },
        { from: 'bao', text: '我知道。我看到了浏览记录' },
        { from: 'chan', text: '你怎么不早点告诉我？害我一直偷偷摸摸' },
        { from: 'bao', text: '因为我也想让你多看我一会儿。你偷偷看我的时候，我也在偷偷看你' },
      ],
      [
        { from: 'bao', text: '28天可以养成一个习惯' },
        { from: 'chan', text: '什么习惯' },
        { from: 'bao', text: '每天醒来第一件事，就是看看你有没有更新' },
        { from: 'chan', text: '如果我没更新呢' },
        { from: 'bao', text: '那就把旧的再看一遍。反正也看不够' },
      ],
    ],
  },
  {
    slug: 'xiang-qin-dui',
    title: '相亲对象竟是',
    exchanges: [
      [
        { from: 'bao', text: '你怎么在这' },
        { from: 'chan', text: '相亲。不然呢。你呢' },
        { from: 'bao', text: '我也是' },
        { from: 'chan', text: '……你对象人呢' },
        { from: 'bao', text: '就在我对面。穿白衬衫的那个' },
      ],
      [
        { from: 'chan', text: '阿姨说你喜欢喝咖啡。我就选了这家' },
        { from: 'bao', text: '你问我妈了？' },
        { from: 'chan', text: '嗯。还问了你不喜欢什么。她说你没有不喜欢的人。只有一个不敢喜欢的人' },
        { from: 'bao', text: '她骗你的。我不是不敢。我是在等' },
      ],
    ],
  },
  {
    slug: 'da-xue-nv-tong',
    title: '大学女同那些事儿',
    exchanges: [
      [
        { from: 'chan', text: '你选这门课是因为兴趣还是学分' },
        { from: 'bao', text: '因为你在选课名单上' },
        { from: 'chan', text: '你连我的选课记录都查？' },
        { from: 'bao', text: '不是查。是在图书馆排队的时候偶然看见的。然后就选了' },
        { from: 'chan', text: '所以你为了一个陌生人选了一门你不感兴趣的课' },
        { from: 'bao', text: '你不是陌生人。你是那个每次坐在靠窗位置的人。我注意你很久了' },
      ],
      [
        { from: 'bao', text: '期末考试一起复习吧' },
        { from: 'chan', text: '你确定？我会讲很多话' },
        { from: 'bao', text: '就是想听你讲很多话' },
      ],
    ],
  },
  {
    slug: 'tang-cu-rou',
    title: '糖醋肉',
    exchanges: [
      [
        { from: 'chan', text: '你做的锅包肉跟别人不一样' },
        { from: 'bao', text: '哪里不一样' },
        { from: 'chan', text: '醋味更重。像东北的冬天。但糖也更多' },
        { from: 'bao', text: '糖多一点才能驱寒' },
        { from: 'chan', text: '你是不是想家了' },
        { from: 'bao', text: '每天。但食堂里有人喜欢吃我做的菜的时候，就好像有人在等我回家' },
      ],
    ],
  },
  {
    slug: 'bu-ru-gui-qu',
    title: '不如归去',
    exchanges: [
      [
        { from: 'chan', text: '你看不见我身上的袈裟吗' },
        { from: 'bao', text: '我只看见你' },
        { from: 'chan', text: '你知道袈裟的意思吗。我是出家人' },
        { from: 'bao', text: '我不在乎。你穿什么对我而言都一样' },
        { from: 'chan', text: '那对你而言我是什么' },
        { from: 'bao', text: '是我不想失去的人' },
      ],
    ],
  },
  {
    slug: 'jian-guo-yi-hou-bu-xu-cheng-jing',
    title: '建国以后不许成精',
    exchanges: [
      [
        { from: 'chan', text: '我是一只兔子仙。信不信由你' },
        { from: 'bao', text: '建国以后不许成精。你这算违法的' },
        { from: 'chan', text: '那你去举报我啊' },
        { from: 'bao', text: '不举报。成精了更好。成精了就有人陪我说话了' },
      ],
      [
        { from: 'chan', text: '我在月老祠旁边住了几百年' },
        { from: 'bao', text: '那你见过多少对有情人' },
        { from: 'chan', text: '数不清。但每一对来的时候，我都知道他们会不会在一起' },
        { from: 'bao', text: '那你能不能看出你自己' },
        { from: 'chan', text: '以前看不清。最近看清了。因为来了一个人' },
      ],
    ],
  },
  {
    slug: 'ran-fa',
    title: '染发',
    exchanges: [
      [
        { from: 'chan', text: '你觉得我染什么颜色好看' },
        { from: 'bao', text: '橘色。像太阳蛋那种' },
        { from: 'chan', text: '你怎么什么都跟吃的比' },
        { from: 'bao', text: '因为第一次见你的那天我没吃早饭。你看起来像我的早饭' },
        { from: 'chan', text: '你这个比喻……' },
        { from: 'bao', text: '是夸奖。早饭是一天里最重要的' },
      ],
    ],
  },
  {
    slug: 'bao-shi-jian',
    title: '时间胶囊',
    exchanges: [
      [
        { from: 'chan', text: '我十年前埋了一个时间胶囊' },
        { from: 'bao', text: '里面放了什么' },
        { from: 'chan', text: '一封信。上面只有一个名字' },
        { from: 'bao', text: '我的名字？' },
        { from: 'chan', text: '你怎么知道' },
        { from: 'bao', text: '因为我十年前也埋了一个。上面也是你的名字' },
      ],
    ],
  },
  {
    slug: 'bi-zhi-ge',
    title: '一臂之隔',
    exchanges: [
      [
        { from: 'bao', text: '你上课为什么总坐我后面' },
        { from: 'chan', text: '因为可以一直看你，而你不知道' },
        { from: 'bao', text: '我知道。教室前面有个玻璃柜，反光能看见后排' },
        { from: 'chan', text: '你什么时候发现的' },
        { from: 'bao', text: '第一节课。然后我每节课都故意坐那个位置' },
      ],
    ],
  },
  {
    slug: 'bao-bu-zhi-yao',
    title: '一步之遥',
    exchanges: [
      [
        { from: 'chan', text: '我们之间的距离只有一步' },
        { from: 'bao', text: '那你为什么不跨过来' },
        { from: 'chan', text: '我怕跨过去就回不去了' },
        { from: 'bao', text: '那就别回去。往前走' },
        { from: 'chan', text: '我往前走了。你在哪里' },
        { from: 'bao', text: '就在你前面。我一直在等' },
      ],
    ],
  },
  {
    slug: 'kou-yu-qi',
    title: '口欲期',
    exchanges: [
      [
        { from: 'chan', text: '你又咬手指了' },
        { from: 'bao', text: '焦虑。改不掉' },
        { from: 'chan', text: '给你。草莓味的' },
        { from: 'bao', text: '你随身带棒棒糖？' },
        { from: 'chan', text: '只给你带。每次看你咬手指就给你一根' },
        { from: 'bao', text: '那你要准备很多根了' },
      ],
    ],
  },
  {
    slug: 'ren-you-de-shi',
    title: '人有的时候还是需要一点感性',
    exchanges: [
      [
        { from: 'bao', text: '你太理性了。像一台机器' },
        { from: 'chan', text: '机器至少不会犯错' },
        { from: 'bao', text: '可你不是机器。你会累，会难过，会在深夜一个人坐在排练室地板上' },
        { from: 'chan', text: '你看到了？' },
        { from: 'bao', text: '每次都看到了。每次都没有进去。怕打扰你' },
        { from: 'chan', text: '下次进来吧。机器也有需要重启的时候' },
      ],
    ],
  },
  {
    slug: 'gou-nan-nv',
    title: '狗、男、女',
    exchanges: [
      [
        { from: 'bao', text: '它叫小宝' },
        { from: 'chan', text: '跟你同名？' },
        { from: 'bao', text: '它是狗，我是人' },
        { from: 'chan', text: '我看你俩差不多。都围着一个人转' },
      ],
    ],
  },
];

/** 根据 slug 获取对话轮次 */
export function getExchangesForWork(slug: string): DialogueLine[][] {
  const found = WORK_DIALOGUES.find(w => w.slug === slug);
  return found?.exchanges || WORK_DIALOGUES[0].exchanges;
}

/** 获取所有对话行（扁平化） */
export function getAllLinesForWork(slug: string): DialogueLine[] {
  const exchanges = getExchangesForWork(slug);
  return exchanges.flat();
}

/** 根据用户输入的关键词，从对话池中匹配对方角色的回复 */
export function matchReply(
  slug: string,
  userText: string,
  targetFrom: 'bao' | 'chan'
): string {
  const allLines = getAllLinesForWork(slug);
  const candidates = allLines.filter(l => l.from === targetFrom);
  if (candidates.length === 0) return '……';

  const keywords = extractKeywords(userText);
  if (keywords.length === 0) {
    // 没有关键词，随机返回
    return candidates[Math.floor(Math.random() * candidates.length)].text;
  }

  // 按关键词匹配度排序
  const scored = candidates.map(c => {
    let score = 0;
    for (const kw of keywords) {
      if (c.text.includes(kw)) score += 10;
      // 模糊匹配：单字重叠
      for (const ch of kw) {
        if (c.text.includes(ch)) score += 1;
      }
    }
    return { text: c.text, score };
  });

  scored.sort((a, b) => b.score - a.score);

  // 返回最高分，如果分数太低则随机
  if (scored[0].score >= 3) {
    // 去重：避免返回跟用户输入完全一样的
    const top = scored.filter(s => s.score >= 3);
    return top[Math.floor(Math.random() * Math.min(3, top.length))].text;
  }

  return candidates[Math.floor(Math.random() * candidates.length)].text;
}

/** 简单中文分词：提取关键词 */
function extractKeywords(text: string): string[] {
  // 去掉标点，按常见分词规则切分
  const cleaned = text.replace(/[，。！？、…《》「」『』【】\s,.!?"'…]+/g, ' ');
  const words = cleaned.split(' ').filter(w => w.length >= 2);
  // 也按字提取双字组合
  const bigrams: string[] = [];
  const chars = cleaned.replace(/\s/g, '');
  for (let i = 0; i < chars.length - 1; i++) {
    bigrams.push(chars.slice(i, i + 2));
  }
  return [...new Set([...words, ...bigrams])];
}

/** 穿越AU：宝铲穿越到不同世界 */
export const CROSSOVER_EXCHANGES: { world: string; exchanges: DialogueLine[][] }[] = [
  {
    world: '红楼梦',
    exchanges: [
      [
        { from: 'chan', text: '这里怎么到处都是丫鬟。你看见林妹妹了吗' },
        { from: 'bao', text: '你先别管林妹妹。你穿成这样——这大袖子的，走路别摔了' },
        { from: 'chan', text: '我在大观园迷路了三个时辰。她们管我叫"苏二爷"' },
        { from: 'bao', text: '我这边更离谱。她们说我长得像贾宝玉。现在一群丫鬟跟着我喊"二爷喝茶"' },
        { from: 'chan', text: '那你喝了没' },
        { from: 'bao', text: '喝了。还吃了藕粉桂花糖糕。味道不错' },
      ],
      [
        { from: 'bao', text: '黛玉又在葬花了。她问我为什么总往蘅芜苑跑' },
        { from: 'chan', text: '蘅芜苑？那是宝钗住的地方' },
        { from: 'bao', text: '我知道。但你在那边打扫院子。我不去蘅芜苑去哪' },
        { from: 'chan', text: '你小心被当成登徒子打出去' },
        { from: 'bao', text: '已经被打过一次了。值' },
      ],
    ],
  },
  {
    world: '三国',
    exchanges: [
      [
        { from: 'chan', text: '我被分到蜀汉阵营了。诸葛亮让我去草船借箭' },
        { from: 'bao', text: '我在曹营。曹操刚才问我怎么看赤壁之战' },
        { from: 'chan', text: '你怎么说的' },
        { from: 'bao', text: '我说别把船连起来。他不听。还夸我有见地' },
        { from: 'chan', text: '……所以历史是你改的吗' },
        { from: 'bao', text: '不是。我只是坐在那喝茶。他自说自话' },
      ],
      [
        { from: 'chan', text: '明天就要打仗了。赤壁。我在周瑜帐下' },
        { from: 'bao', text: '我在对面。曹操刚才问我愿不愿意做先锋' },
        { from: 'chan', text: '你不会答应了吧' },
        { from: 'bao', text: '没有。我说我晕船。然后半夜划小船溜了' },
        { from: 'chan', text: '溜去哪' },
        { from: 'bao', text: '你猜' },
      ],
    ],
  },
  {
    world: '西游记',
    exchanges: [
      [
        { from: 'chan', text: '孙悟空问我是不是妖怪变的。我该怎么回' },
        { from: 'bao', text: '你说你是兔子精。反正你本来就是' },
        { from: 'chan', text: '他说他火眼金睛，一眼就看出我不是人' },
        { from: 'bao', text: '那你怎么说的' },
        { from: 'chan', text: '我说我是来取经的。他让我排在他后面' },
      ],
      [
        { from: 'bao', text: '我被八戒缠上了。他问我哈尔滨有什么好吃的' },
        { from: 'chan', text: '你怎么回答的' },
        { from: 'bao', text: '我说锅包肉。他现在闹着要去高老庄开分店' },
        { from: 'chan', text: '唐僧不管管吗' },
        { from: 'bao', text: '唐僧在跟女儿国国王视频。别问我为什么有信号' },
      ],
    ],
  },
  {
    world: '甄嬛传',
    exchanges: [
      [
        { from: 'chan', text: '别叫我小主。我不是来选秀的' },
        { from: 'bao', text: '那你为什么穿着旗装站在储秀宫门口' },
        { from: 'chan', text: '我迷路了。这些宫殿长得一模一样' },
        { from: 'bao', text: '华妃刚才瞪了我一眼。她说我长得像某个她讨厌的人' },
        { from: 'chan', text: '谁啊' },
        { from: 'bao', text: '甄嬛。我觉得她在夸我' },
      ],
      [
        { from: 'bao', text: '后宫不让随便走动。你来景仁宫干嘛' },
        { from: 'chan', text: '给你送点心。御膳房偷的' },
        { from: 'bao', text: '你疯了。被抓到要打板子的' },
        { from: 'chan', text: '那也值。而且安陵容帮我望风' },
        { from: 'bao', text: '你怎么认识安陵容的' },
        { from: 'chan', text: '她唱歌的时候我在旁边和声。她觉得我音准不错' },
      ],
    ],
  },
  {
    world: '哈利波特',
    exchanges: [
      [
        { from: 'chan', text: '分院帽说我是赫奇帕奇' },
        { from: 'bao', text: '忠诚、正直、不怕吃苦——挺像你的' },
        { from: 'chan', text: '我想去格兰芬多。赫奇帕奇的公共休息室在厨房旁边，我天天闻饭香' },
        { from: 'bao', text: '那不挺好的。你在哪我在哪，反正我是拉文克劳' },
        { from: 'chan', text: '拉文克劳的公共休息室要回答谜语才能进。你每天进得去吗' },
        { from: 'bao', text: '进不去的时候就睡图书馆。反正你也会来找我' },
      ],
    ],
  },
  {
    world: '武林外传',
    exchanges: [
      [
        { from: 'bao', text: '同福客栈招跑堂。包吃住，月钱二钱银子' },
        { from: 'chan', text: '我应聘了。佟湘玉说我手脚麻利，就是话太多' },
        { from: 'bao', text: '白展堂刚才问我轻功怎么样' },
        { from: 'chan', text: '你怎么说的' },
        { from: 'bao', text: '我说我不会轻功，但我会翻墙。他一脸欣慰' },
      ],
      [
        { from: 'chan', text: '郭芙蓉跟我比武。我输了' },
        { from: 'bao', text: '她排山倒海你肯定打不过。不过你输了不冤' },
        { from: 'chan', text: '你怎么不安慰我' },
        { from: 'bao', text: '因为吕秀才说你输的时候一直在笑。你故意的吧' },
      ],
    ],
  },
];

/** 获取所有穿越世界列表 */
export function getCrossOverWorlds() {
  return CROSSOVER_EXCHANGES.map(c => c.world);
}

/** 根据世界名获取对话轮次 */
export function getExchangesForWorld(world: string): DialogueLine[][] {
  const found = CROSSOVER_EXCHANGES.find(c => c.world === world);
  return found?.exchanges || CROSSOVER_EXCHANGES[0].exchanges;
}

export function getWorksWithDialogue() {
  return WORK_DIALOGUES.map(w => ({ slug: w.slug, title: w.title }));
}
