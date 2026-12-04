import Link from 'next/link';
import { announcementsRoute, docsRoute, downloadRoute, pricingRoute } from '@/lib/shared';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <span>© 2026 Project Pigeon All rights reserved. Made in China.</span>
        <span className="site-footer__links">
          <Link href={announcementsRoute}>公告</Link>
          <Link href={downloadRoute}>下载</Link>
          <Link href={docsRoute}>文档</Link>
          <Link href={pricingRoute}>定价</Link>
        </span>
      </div>
    </footer>
  );
}
