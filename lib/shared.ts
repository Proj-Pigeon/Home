import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Project Pigeon';
export const docsRoute = '/docs';
export const downloadRoute = '/download';
export const pricingRoute = '/pricing';
export const announcementsRoute = '/announcements';
export const legalRoute = '/legal';
export const termsRoute = '/legal/terms';
export const privacyRoute = '/legal/privacy';
export const refundRoute = '/legal/refund';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

export const gitConfig = {
  user: 'Project-Pigeon',
  repo: 'Home',
  branch: 'main',
};

export const guEarthConfig = {
  user: 'Proj-Pigeon',
  repo: 'GuEarth',
  updaterUrl: 'https://guearth-updater.isla.fan',
  releasesUrl: 'https://github.com/Proj-Pigeon/GuEarth/releases',
  previewImage: '/guearth/download.png',
};

export const cnMirrorUrl = 'https://pigeon.nexaorion.cn';

const getContentUrl = createGetUrl(docsContentRoute);

export function getPageMarkdownUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'content.md'];

  return { segments, url: getContentUrl(segments, page.locale) };
}

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
