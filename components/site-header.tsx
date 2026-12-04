import Link from 'next/link';
import { AnnouncementBanner } from '@/components/announcement-banner';
import { ThemeToggle } from '@/components/theme-toggle';
import { GithubMark } from '@/components/github-mark';
import { docsRoute, downloadRoute, guEarthConfig, pricingRoute } from '@/lib/shared';

export function SiteHeader({
  activePath,
  showBanner = true,
}: {
  activePath?: '/docs' | '/download' | '/pricing';
  showBanner?: boolean;
}) {
  return (
    <>
      {showBanner ? <AnnouncementBanner /> : null}
      <header className="site-header">
        <div className="site-header__inner">
          <Link href="/" className="brand" aria-label="鸽群计划首页">
            <span className="brand__mark" aria-hidden="true">
              <img src="/project-pigeon.png" alt="" />
            </span>
            <span>鸽群计划</span>
          </Link>

          <nav className="site-nav" aria-label="主导航">
            <Link
              href={downloadRoute}
              className={activePath === '/download' ? 'is-active' : undefined}
            >
              下载
            </Link>
            <Link href={docsRoute} className={activePath === '/docs' ? 'is-active' : undefined}>
              文档
            </Link>
            <Link
              href={pricingRoute}
              className={activePath === '/pricing' ? 'is-active' : undefined}
            >
              定价
            </Link>
          </nav>

          <div className="header-actions">
            <ThemeToggle />
            <a
              className="icon-btn"
              href={`https://github.com/${guEarthConfig.user}/${guEarthConfig.repo}`}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub 仓库"
            >
              <GithubMark />
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
