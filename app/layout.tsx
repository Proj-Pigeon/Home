import { RootProvider } from 'fumadocs-ui/provider/next';
import Script from 'next/script';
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
        <Script
          src="https://analytics.nexaorion.tech/script.js"
          data-website-id="1c8cfc40-adaa-4ca6-aa5c-ec54bba30870"
        />
        <Script
          src="https://analytics.nexaorion.tech/recorder.js"
          data-website-id="1c8cfc40-adaa-4ca6-aa5c-ec54bba30870"
          data-sample-rate="0.15"
          data-mask-level="moderate"
          data-max-duration="300000"
        />
      </body>
    </html>
  );
}
