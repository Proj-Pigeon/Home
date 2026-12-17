import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { formatAnnouncementDate, getAnnouncements } from '@/lib/announcements';

export const metadata: Metadata = {
  title: '公告',
  description: '咕咕地球与 Project Pigeon（鸽群计划）的官方公告与重要动态。',
  alternates: { canonical: '/announcements' },
};

export default function AnnouncementsIndexPage() {
  const announcements = getAnnouncements();

  return (
    <div className="shell">
      <SiteHeader showBanner={false} />
      <main className="an-main">
        <header className="an-index-hero">
          <h1>公告</h1>
          <p>官方公告与重要动态。</p>
        </header>

        <div className="an-list">
          {announcements.map((item) => (
            <Link key={item.url} href={item.url} className="an-list__card">
              <div className="an-meta">
                <span className="an-badge">{item.data.tag}</span>
                <time dateTime={item.data.date}>{formatAnnouncementDate(item.data.date)}</time>
              </div>
              <h2>{item.data.title}</h2>
              {item.data.description || item.data.lede ? (
                <p>{item.data.description ?? item.data.lede}</p>
              ) : null}
              <span className="an-list__more">
                阅读全文
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
