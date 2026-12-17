import { downloadRoute, guEarthConfig } from './shared';

export const siteUrl = 'https://www.project-pigeon.com';
export const siteName = '咕咕地球 GuEarth';
export const ogImage = { url: '/og.jpg', width: 1200, height: 630, alt: '咕咕地球三维数字地球界面' };

export const siteDescription =
  '咕咕地球（GuEarth）是免费开源的 AI 三维数字地球桌面软件，为中国高中地理教学设计：3D 地球与地形、EOQ 智能助手、覆盖必修与选择性必修的地理实验室（晨昏线、气压带风带、板块运动、胡焕庸线等），支持 Windows 与 Linux。';

export const keywords = [
  '咕咕地球',
  'GuEarth',
  '鸽群计划',
  'Project Pigeon',
  '三维地球',
  '数字地球',
  '3D 地球软件',
  '地理教学软件',
  '高中地理',
  '地理实验室',
  'AI 地理助手',
  '谷歌地球替代',
  'Google Earth 替代',
  '开源数字地球',
  'CesiumJS',
];

const org = {
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: 'Project Pigeon',
  alternateName: '鸽群计划',
  url: siteUrl,
  logo: `${siteUrl}/project-pigeon.png`,
  email: 'contact@project-pigeon.com',
  sameAs: [`https://github.com/${guEarthConfig.user}`],
  parentOrganization: {
    '@type': 'Organization',
    name: 'Akarin Inc.',
    alternateName: '灯凛股份有限公司',
  },
};

export const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    org,
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      inLanguage: 'zh-CN',
      publisher: { '@id': `${siteUrl}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${siteUrl}/#software`,
      name: '咕咕地球',
      alternateName: 'GuEarth',
      description: siteDescription,
      url: siteUrl,
      downloadUrl: `${siteUrl}${downloadRoute}`,
      image: `${siteUrl}${ogImage.url}`,
      applicationCategory: 'EducationalApplication',
      applicationSubCategory: '三维数字地球 / 地理教学',
      operatingSystem: 'Windows, Linux',
      license: 'https://www.apache.org/licenses/LICENSE-2.0',
      isAccessibleForFree: true,
      inLanguage: 'zh-CN',
      audience: { '@type': 'EducationalAudience', educationalRole: ['teacher', 'student'] },
      codeRepository: `https://github.com/${guEarthConfig.user}/${guEarthConfig.repo}`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': `${siteUrl}/#organization` },
    },
  ],
};

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
