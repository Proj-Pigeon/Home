import Link from 'next/link';
import { docsRoute, downloadRoute } from '@/lib/shared';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <span>© 2026 Project Pigeon All rights reserved. Made in China.</span>
        <span className="site-footer__links">
          <Link href={downloadRoute}>下载</Link>
          <Link href={docsRoute}>文档</Link>
        </span>
      </div>
    </footer>
  );
}
