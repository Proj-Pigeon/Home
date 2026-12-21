import { RootProvider } from 'fumadocs-ui/provider/next';
import { PrivacyConsent } from '@/components/privacy-consent';
import './global.css';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';
import { MainlandNotice } from '@/components/mainland-notice';
import { keywords, ogImage, siteDescription, siteName, siteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: '咕咕地球 GuEarth：免费开源的 AI 三维地球，为高中地理教学设计',
    template: '%s · 咕咕地球',
  },
  description: siteDescription,
  applicationName: '咕咕地球',
  keywords,
  authors: [{ name: 'Project Pigeon（鸽群计划）', url: siteUrl }],
  creator: 'Project Pigeon',
  publisher: 'Akarin Inc.',
  category: 'education',
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    siteName,
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    images: [ogImage.url],
  },
  icons: {
    icon: '/project-pigeon.png',
    apple: '/project-pigeon.png',
  },
};

const inter = Inter({
  subsets: ['latin'],
});

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="zh-CN" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider>{children}</RootProvider>
        <MainlandNotice />
        <PrivacyConsent />
      </body>
    </html>
  );
}
