import { loader } from 'fumadocs-core/source';
import { defineCollections } from 'fumadocs-mdx/macro';
import { announcementsRoute } from './shared';

export interface AnnouncementFrontmatter {
  title: string;
  description?: string;
  lede?: string;
  date: string;
  tag: string;
  author: string;
  banner?: string;
  bannerAction: string;
  pinned: boolean;
  draft: boolean;
}

const announcementSchema = {
  '~standard': {
    version: 1 as const,
    vendor: 'project-pigeon',
    types: undefined as unknown as {
      input: unknown;
      output: AnnouncementFrontmatter;
    },
    validate(value: unknown) {
      if (!value || typeof value !== 'object') {
        return { issues: [{ message: 'Announcement frontmatter must be an object.' }] };
      }

      const raw = value as Record<string, unknown>;
      const issues: { message: string; path?: string[] }[] = [];

      const title = typeof raw.title === 'string' ? raw.title.trim() : '';
      if (!title) {
        issues.push({ message: 'title is required.', path: ['title'] });
      }

      let date = '';
      if (raw.date instanceof Date && !Number.isNaN(raw.date.getTime())) {
        date = raw.date.toISOString().slice(0, 10);
      } else if (typeof raw.date === 'string') {
        date = raw.date.trim();
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        issues.push({ message: 'date must be in YYYY-MM-DD format.', path: ['date'] });
      }

      if (issues.length > 0) {
        return { issues };
      }

      const optString = (key: string) =>
        typeof raw[key] === 'string' && raw[key].trim().length > 0 ? raw[key].trim() : undefined;

      return {
        value: {
          title,
          description: optString('description'),
          lede: optString('lede'),
          date,
          tag: optString('tag') ?? '公告',
          author: optString('author') ?? 'Project Pigeon（鸽群计划）',
          banner: optString('banner'),
          bannerAction: optString('bannerAction') ?? '阅读全文',
          pinned: raw.pinned === true,
          draft: raw.draft === true,
        } satisfies AnnouncementFrontmatter,
      };
    },
  },
};

const announcementsCollection = defineCollections({
  type: 'doc',
  dir: 'content/announcements',
  schema: announcementSchema,
});

export const announcementsSource = loader({
  baseUrl: announcementsRoute,
  source: announcementsCollection.toFumadocsSource(),
});

export type AnnouncementPage = ReturnType<typeof announcementsSource.getPages>[number];

export function getAnnouncements(): AnnouncementPage[] {
  return announcementsSource
    .getPages()
    .filter((page) => !page.data.draft)
    .sort((a, b) => {
      if (a.data.date !== b.data.date) {
        return b.data.date.localeCompare(a.data.date);
      }
      return a.url.localeCompare(b.url);
    });
}

export function getAnnouncementBySlug(slug: string): AnnouncementPage | undefined {
  const page = announcementsSource.getPage([slug]);
  if (!page || page.data.draft) return undefined;
  return page;
}

export function getActiveBannerAnnouncement(): AnnouncementPage | undefined {
  const candidates = getAnnouncements().filter((page) => Boolean(page.data.banner));
  if (candidates.length === 0) return undefined;
  return candidates.find((page) => page.data.pinned) ?? candidates[0];
}

export function formatAnnouncementDate(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  if (!year || !month || !day) return date;
  return `${year} 年 ${month} 月 ${day} 日`;
}
