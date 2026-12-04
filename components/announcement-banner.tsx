import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getActiveBannerAnnouncement } from '@/lib/announcements';

export function AnnouncementBanner() {
  const announcement = getActiveBannerAnnouncement();
  if (!announcement || !announcement.data.banner) return null;

  return (
    <div className="site-banner" role="region" aria-label="站点公告">
      <Link href={announcement.url} className="site-banner__link">
        <span className="site-banner__inner">
          <span className="site-banner__tag">{announcement.data.tag}</span>
          <span className="site-banner__text">{announcement.data.banner}</span>
          <span className="site-banner__action">
            {announcement.data.bannerAction}
            <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
          </span>
        </span>
      </Link>
    </div>
  );
}
