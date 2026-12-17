import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, ChevronDown } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { getLegalMDXComponents } from '@/components/legal-mdx';
import { formatLegalDate, getLegalDocBySlug, getLegalDocs, legalEntity } from '@/lib/legal';
import { legalRoute, pricingRoute } from '@/lib/shared';

export function generateStaticParams() {
  return getLegalDocs()
    .map((page) => page.slugs[0])
    .filter((slug): slug is string => Boolean(slug))
    .map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<'/legal/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params;
  const page = getLegalDocBySlug(slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    alternates: { canonical: page.url },
  };
}

export default async function LegalDetailPage(props: PageProps<'/legal/[slug]'>) {
  const { slug } = await props.params;
  const page = getLegalDocBySlug(slug);
  if (!page) notFound();

  const docs = getLegalDocs();
  const otherDocs = docs.filter((item) => item.url !== page.url);
  const tocItems = (page.data.toc ?? []).filter((item) => item.depth === 2 || item.depth === 3);
  const MDX = page.data.body;

  return (
    <div className="shell">
      <SiteHeader showBanner={false} />
      <main className="lg-main">
        <div className="lg-topbar">
          <Link href={legalRoute} className="an-back">
            <ArrowLeft size={15} strokeWidth={1.9} aria-hidden="true" />
            全部法律文件
          </Link>

          <nav className="lg-tabs" aria-label="法律文件导航">
            {docs.map((item) => (
              <Link
                key={item.url}
                href={item.url}
                className="lg-tab"
                aria-current={item.url === page.url ? 'page' : undefined}
              >
                {item.data.title}
              </Link>
            ))}
          </nav>
        </div>

        <div className="lg-layout">
          <article className="lg-article">
            <header className="lg-header">
              <div className="lg-meta">
                <span className="lg-badge">{page.data.englishTitle}</span>
                <span>生效日期：{formatLegalDate(page.data.effectiveDate)}</span>
                <span className="an-meta__sep" aria-hidden="true">
                  ·
                </span>
                <span>最后更新：{formatLegalDate(page.data.updatedDate)}</span>
                <span className="an-meta__sep" aria-hidden="true">
                  ·
                </span>
                <span>运营实体：{legalEntity.name}</span>
              </div>

              <h1>{page.data.title}</h1>
            </header>

            {tocItems.length > 0 ? (
              <details className="lg-toc-mobile">
                <summary>
                  <span>本页目录</span>
                  <ChevronDown size={16} aria-hidden="true" />
                </summary>
                <nav aria-label="本页目录">
                  <ul>
                    {tocItems.map((item) => (
                      <li key={item.url} data-depth={item.depth}>
                        <a href={item.url}>{item.title}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </details>
            ) : null}

            <div className="lg-body">
              <MDX components={getLegalMDXComponents()} />
            </div>

            <nav className="lg-footer-nav" aria-label="相关页面">
              {otherDocs.map((item) => (
                <Link key={item.url} href={item.url} className="an-footer-link">
                  {item.data.title}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              ))}
              <Link href={pricingRoute} className="an-footer-link">
                查看定价方案
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </nav>
          </article>

          {tocItems.length > 0 ? (
            <aside className="lg-toc" aria-label="本页目录">
              <p className="lg-toc__title">本页目录</p>
              <nav>
                <ul>
                  {tocItems.map((item) => (
                    <li key={item.url} data-depth={item.depth}>
                      <a href={item.url}>{item.title}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          ) : null}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
