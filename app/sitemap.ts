import type { MetadataRoute } from 'next';
import { source } from '@/lib/source';
import { getAnnouncements } from '@/lib/announcements';
import { getLegalDocs } from '@/lib/legal';
import { siteUrl } from '@/lib/seo';
import { announcementsRoute, downloadRoute, legalRoute, pricingRoute } from '@/lib/shared';

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${siteUrl}${path === '/' ? '' : path}`;

  return [
    { url: url('/'), changeFrequency: 'weekly', priority: 1 },
    { url: url(downloadRoute), changeFrequency: 'weekly', priority: 0.9 },
    { url: url(pricingRoute), changeFrequency: 'monthly', priority: 0.6 },
    ...source.getPages().map((page) => ({
      url: url(page.url),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    { url: url(announcementsRoute), changeFrequency: 'weekly', priority: 0.5 },
    ...getAnnouncements().map((page) => ({
      url: url(page.url),
      lastModified: page.data.date,
      priority: 0.5,
    })),
    { url: url(legalRoute), changeFrequency: 'yearly', priority: 0.2 },
    ...getLegalDocs().map((page) => ({
      url: url(page.url),
      lastModified: page.data.updatedDate,
      priority: 0.2,
    })),
  ];
}
