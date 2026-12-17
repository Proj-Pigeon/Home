import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { formatLegalDate, getLegalDocs, legalEntity } from '@/lib/legal';

export const metadata: Metadata = {
  title: '法律文件',
  description:
    'Project Pigeon（鸽群计划）、咕咕地球及鸽云（Pigeon Cloud）的用户协议、隐私政策与退款政策。',
  alternates: { canonical: '/legal' },
};

export default function LegalIndexPage() {
  const docs = getLegalDocs();

  return (
    <div className="shell">
      <SiteHeader showBanner={false} />
      <main className="lg-main lg-main--index">
        <header className="an-index-hero">
          <h1>法律文件</h1>
          <p>
            由 {legalEntity.name}（{legalEntity.chineseName}）制定的用户协议、隐私政策与退款政策。
          </p>
        </header>

        <div className="an-list">
          {docs.map((item) => (
            <Link key={item.url} href={item.url} className="an-list__card">
              <div className="an-meta">
                <span className="lg-badge">{item.data.englishTitle}</span>
                <span>更新于 {formatLegalDate(item.data.updatedDate)}</span>
              </div>
              <h2>{item.data.title}</h2>
              <p>{item.data.description}</p>
              <span className="an-list__more">
                阅读全文
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <section className="lg-entity-card" aria-label="运营实体信息">
          <h2 className="lg-entity-card__title">运营实体与联系信息</h2>
          <dl className="lg-entity-card__list">
            <div className="lg-entity-card__item">
              <dt>运营实体</dt>
              <dd>
                {legalEntity.name}（{legalEntity.chineseName}，注册于{legalEntity.jurisdiction}）
              </dd>
            </div>
            <div className="lg-entity-card__item">
              <dt>注册地址</dt>
              <dd>{legalEntity.address}</dd>
            </div>
            <div className="lg-entity-card__item">
              <dt>客服与合规邮箱</dt>
              <dd>
                <a href={`mailto:${legalEntity.email}`} className="lg-link">
                  {legalEntity.email}
                </a>
              </dd>
            </div>
          </dl>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
