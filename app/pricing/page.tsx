import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export const metadata: Metadata = {
  title: '定价',
  description: '咕咕地球的订阅方案：Free、Plus 与 Pro。',
};

const plans = [
  {
    name: 'Free',
    price: '$0',
    credits: '100 积分（一次性）',
    queries: '不包含',
    support: '社区支持',
  },
  {
    name: 'Plus',
    price: '$2.99',
    credits: '1,500 积分',
    queries: '500 次 / 月',
    support: '工单支持',
  },
  {
    name: 'Pro',
    price: '$9.99',
    credits: '5,000 积分',
    queries: '2,000 次 / 月',
    support: '优先客户支持',
  },
];

export default function PricingPage() {
  return (
    <div className="shell">
      <SiteHeader activePath="/pricing" />
      <main className="pr-main">
        <header className="pr-hero">
          <h1>定价</h1>
          <p>选择适合你的方案</p>
        </header>

        <section className="pr-section" aria-labelledby="pr-section-title">
          <h2 id="pr-section-title" className="pr-section__title">
            订阅方案
          </h2>

          <div className="pr-grid">
            {plans.map((plan) => (
              <article className="pr-card" key={plan.name}>
                <h3>{plan.name}</h3>

                <p className="pr-price">
                  <span className="pr-price__amount">{plan.price}</span>
                  <span className="pr-price__unit">/ 月</span>
                </p>

                <button type="button" className="pr-btn" disabled>
                  订阅（准备中）
                </button>

                <dl className="pr-list">
                  <div>
                    <dt>AI Credits</dt>
                    <dd>{plan.credits}</dd>
                  </div>
                  <div>
                    <dt>API 查询</dt>
                    <dd>{plan.queries}</dd>
                  </div>
                  <div>
                    <dt>支持</dt>
                    <dd>{plan.support}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <p className="pr-note">订阅功能正在准备中，暂时无法购买。由 Akarin Inc. 提供技术服务。</p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
