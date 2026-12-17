import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { DownloadPlatforms } from '@/components/download-platforms';
import { getGuEarthDownloadData } from '@/lib/hazel';
import { guEarthConfig } from '@/lib/shared';

export const metadata: Metadata = {
  title: '免费下载咕咕地球',
  description: '免费下载咕咕地球 GuEarth 最新版。开源 AI 三维地球，为高中地理教学设计。',
  alternates: { canonical: '/download' },
};

export default async function DownloadPage() {
  const data = await getGuEarthDownloadData();

  return (
    <div className="shell">
      <SiteHeader activePath="/download" />
      <main className="dl-main">
        <header className="dl-hero">
          <h1>下载</h1>
          <p>下载适合你操作系统的 咕咕地球 版本</p>
        </header>

        <section className="dl-section" aria-labelledby="dl-section-title">
          <h2 id="dl-section-title" className="dl-section__title">
            立即使用 咕咕地球
          </h2>

          <div className="dl-card">
            <div className="dl-card__info">
              <div className="dl-card__head">
                <h3>咕咕地球</h3>
                {data.version ? <span className="dl-version">{data.version}</span> : null}
              </div>

              <p className="dl-card__desc">
                基于最新技术栈和 Agent Harness 架构，真正让 AI 技术进入地理课堂。
              </p>

              <div className="dl-card__links">
                <Link href="/docs/what-is-guearth" className="dl-ext-link">
                  了解更多
                  <ExternalLink size={14} strokeWidth={1.9} aria-hidden="true" />
                </Link>
                <a
                  href={data.releaseNotesUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="dl-ext-link"
                >
                  最近更新
                  <ExternalLink size={14} strokeWidth={1.9} aria-hidden="true" />
                </a>
              </div>

              <DownloadPlatforms platforms={data.platforms} />
            </div>

            <div className="dl-card__media">
              <div className="dl-shot">
                <img
                  src={guEarthConfig.previewImage}
                  alt="咕咕地球软件界面预览"
                  width={1920}
                  height={1080}
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
