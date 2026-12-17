import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { getAnnouncementMDXComponents } from '@/components/announcement-mdx';
import {
  formatAnnouncementDate,
  getAnnouncementBySlug,
  getAnnouncements,
} from '@/lib/announcements';
import { announcementsRoute, docsRoute, downloadRoute, guEarthConfig } from '@/lib/shared';
import { ogImage } from '@/lib/seo';

export function generateStaticParams() {
  return getAnnouncements()
    .map((page) => page.slugs[0])
    .filter((slug): slug is string => Boolean(slug))
    .map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<'/announcements/[slug]'>,
): Promise<Metadata> {
  const { slug } = await props.params;
  const page = getAnnouncementBySlug(slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description ?? page.data.lede,
    alternates: { canonical: page.url },
    openGraph: { type: 'article', publishedTime: page.data.date, images: [ogImage] },
  };
}

export default async function AnnouncementDetailPage(props: PageProps<'/announcements/[slug]'>) {
  const { slug } = await props.params;
  const page = getAnnouncementBySlug(slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const lede = page.data.lede ?? page.data.description;

  return (
    <div className="shell">
      <SiteHeader showBanner={false} />
      <main className="an-main">
        <div className="an-nav">
          <Link href={announcementsRoute} className="an-back">
            <ArrowLeft size={15} strokeWidth={1.9} aria-hidden="true" />
            全部公告
          </Link>
        </div>

        <article className="an-article">
          <header className="an-header">
            <div className="an-meta">
              <span className="an-badge">{page.data.tag}</span>
              <time dateTime={page.data.date}>{formatAnnouncementDate(page.data.date)}</time>
              <span className="an-meta__sep" aria-hidden="true">
                ·
              </span>
              <span>{page.data.author}</span>
            </div>

            <h1>{page.data.title}</h1>

            {lede ? <p className="an-lede">{lede}</p> : null}
          </header>

          <div className="an-body">
            <MDX components={getAnnouncementMDXComponents()} />
          </div>
        </article>

        <nav className="an-footer-nav" aria-label="相关页面">
          <Link href={downloadRoute} className="an-footer-link">
            下载咕咕地球
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <Link href={docsRoute} className="an-footer-link">
            查阅使用文档
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <a
            href={`https://github.com/${guEarthConfig.user}/${guEarthConfig.repo}`}
            target="_blank"
            rel="noreferrer"
            className="an-footer-link"
          >
            GitHub 仓库
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      </main>
      <SiteFooter />
    </div>
  );
}
