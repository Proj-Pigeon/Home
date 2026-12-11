import { loader } from 'fumadocs-core/source';
import { defineCollections } from 'fumadocs-mdx/macro';
import { legalRoute } from './shared';

export const legalEntity = {
  name: 'Akarin Inc.',
  chineseName: '灯凛股份有限公司',
  jurisdiction: '美国特拉华州（Delaware, United States）',
  address: '2803 Philadelphia Pike, Suite B #1969, Claymont, Delaware 19703, United States',
  email: 'hi@akarin.co',
} as const;

export interface LegalFrontmatter {
  title: string;
  englishTitle: string;
  description: string;
  summary?: string;
  effectiveDate: string;
  updatedDate: string;
  order: number;
}

function parseDateValue(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === 'string') {
    return value.trim();
  }
  return '';
}

const legalSchema = {
  '~standard': {
    version: 1 as const,
    vendor: 'project-pigeon',
    types: undefined as unknown as {
      input: unknown;
      output: LegalFrontmatter;
    },
    validate(value: unknown) {
      if (!value || typeof value !== 'object') {
        return { issues: [{ message: 'Legal frontmatter must be an object.' }] };
      }

      const raw = value as Record<string, unknown>;
      const issues: { message: string; path?: string[] }[] = [];

      const title = typeof raw.title === 'string' ? raw.title.trim() : '';
      if (!title) {
        issues.push({ message: 'title is required.', path: ['title'] });
      }

      const englishTitle = typeof raw.englishTitle === 'string' ? raw.englishTitle.trim() : '';
      if (!englishTitle) {
        issues.push({ message: 'englishTitle is required.', path: ['englishTitle'] });
      }

      const description = typeof raw.description === 'string' ? raw.description.trim() : '';
      if (!description) {
        issues.push({ message: 'description is required.', path: ['description'] });
      }

      const effectiveDate = parseDateValue(raw.effectiveDate);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(effectiveDate)) {
        issues.push({
          message: 'effectiveDate must be in YYYY-MM-DD format.',
          path: ['effectiveDate'],
        });
      }

      const updatedDate = parseDateValue(raw.updatedDate);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(updatedDate)) {
        issues.push({
          message: 'updatedDate must be in YYYY-MM-DD format.',
          path: ['updatedDate'],
        });
      }

      const order = typeof raw.order === 'number' ? raw.order : Number(raw.order);
      if (!Number.isFinite(order)) {
        issues.push({ message: 'order must be a finite number.', path: ['order'] });
      }

      if (issues.length > 0) {
        return { issues };
      }

      const summary =
        typeof raw.summary === 'string' && raw.summary.trim().length > 0
          ? raw.summary.trim()
          : undefined;

      return {
        value: {
          title,
          englishTitle,
          description,
          summary,
          effectiveDate,
          updatedDate,
          order,
        } satisfies LegalFrontmatter,
      };
    },
  },
};

const legalCollection = defineCollections({
  type: 'doc',
  dir: 'content/legal',
  schema: legalSchema,
});

export const legalSource = loader({
  baseUrl: legalRoute,
  source: legalCollection.toFumadocsSource(),
});

export type LegalPage = ReturnType<typeof legalSource.getPages>[number];

export function getLegalDocs(): LegalPage[] {
  return legalSource
    .getPages()
    .slice()
    .sort((a, b) => {
      if (a.data.order !== b.data.order) {
        return a.data.order - b.data.order;
      }
      return a.url.localeCompare(b.url);
    });
}

export function getLegalDocBySlug(slug: string): LegalPage | undefined {
  return legalSource.getPage([slug]);
}

export function formatLegalDate(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  if (!year || !month || !day) return date;
  return `${year} 年 ${month} 月 ${day} 日`;
}
