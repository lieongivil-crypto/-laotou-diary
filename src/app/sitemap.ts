import { MetadataRoute } from 'next';
import { getAllWorks, getAllWorkSlugs, getAllChapterSlugs } from '@/lib/content';
import { getAllAnalysisPosts } from '@/lib/analysis';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://laotou-diary.vercel.app';
  const slugs = getAllWorkSlugs();

  const entries: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/novel`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/random`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/mailbox`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/character/zhang-zeyu`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/character/su-xinhao`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/character/bao-chan`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/analysis`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/search`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
  ];

  // Analysis posts
  const analysisPosts = getAllAnalysisPosts();
  for (const post of analysisPosts) {
    entries.push({
      url: `${baseUrl}/analysis/${post.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    });
  }

  // Novel detail pages
  for (const slug of slugs) {
    entries.push({
      url: `${baseUrl}/novel/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    });

    // Chapter pages
    const chapters = getAllChapterSlugs(slug);
    for (const ch of chapters) {
      entries.push({
        url: `${baseUrl}/novel/${slug}/${ch}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      });
    }
  }

  return entries;
}
