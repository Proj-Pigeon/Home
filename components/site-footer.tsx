import Link from 'next/link';
import { PrivacySettingsButton } from '@/components/privacy-consent';
import {
  announcementsRoute,
  docsRoute,
  downloadRoute,
  pricingRoute,
  privacyRoute,
  refundRoute,
  termsRoute,
} from '@/lib/shared';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <span>© 2026 Project Pigeon All rights reserved. Made in China.</span>
        <nav className="site-footer__nav" aria-label="页脚导航">
          <span className="site-footer__links">
            <Link href={announcementsRoute}>公告</Link>
            <Link href={downloadRoute}>下载</Link>
            <Link href={docsRoute}>文档</Link>
            <Link href={pricingRoute}>定价</Link>
          </span>
          <span className="site-footer__sep" aria-hidden="true" />
          <span className="site-footer__links">
            <Link href={termsRoute}>用户协议</Link>
            <Link href={privacyRoute}>隐私政策</Link>
            <PrivacySettingsButton />
            <Link href={refundRoute}>退款政策</Link>
          </span>
        </nav>
      </div>
    </footer>
  );
}
