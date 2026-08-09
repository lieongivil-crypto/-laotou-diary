import fs from 'fs';
import path from 'path';

const NOVEL = '/Users/hereisnt_zhen/laotou-diary/content/novel'

for d in sorted(os.listdir(NOVEL)):
    mp = os.path.join(NOVEL, d, 'metadata.json')
    if not os.path.exists(mp): continue

    with open(mp, 'r', encoding='utf-8') as f:
        meta = json.load(f)

    # 重新计算字数与阅读时间 (1w字 = 30分钟)
    w = meta.get('words', 0)
    minutes = max(1, round((w / 10000) * 30))
    if minutes >= 60:
        meta['readingTime'] = f'约 {minutes // 60} 小时 {minutes % 60} 分钟'
    else:
        meta['readingTime'] = f'约 {minutes} 分钟'

    with open(mp, 'w', encoding='utf-8') as f:
        json.dump(meta, f, ensure_ascii=False, indent=2)
    print(f"✅ 《{meta['title']}》: 更新阅读时间为 {meta['readingTime']}")
