import type { Metadata } from 'next';
import Link from 'next/link';
import { CircleCheck } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { privacyRoute, refundRoute, termsRoute } from '@/lib/shared';

export const metadata: Metadata = {
  title: '定价',
  description: '咕咕地球的订阅方案：Free 永久免费（含全部教学模块与 3D 地球，支持自带模型 Key），Plus 与 Pro 提供更多 AI 积分与 API 查询。',
  alternates: { canonical: '/pricing' },
};

const plans = [
  {
    name: 'Free',
    amount: '0',
    description: '适合初学者，轻松上手 AI 数字地球',
    unit: '/ 月，永久免费',
    cta: { label: '免费下载', href: '/download' },
    featured: false,
    lead: null,
    features: [
      '100 AI 积分（一次性）',
      '访问有限的开源 AI 模型',
      '完整的地球与 3D 地形浏览',
      '全部教学模块与标注工具',
      '不限量的中国访问优化',
      '自定义大模型提供商（BYOK）',
      '社区支持',
    ],
  },
  {
    name: 'Plus',
    amount: '2.99',
    description: '适合日常使用的进阶用户',
    unit: '/ 月',
    cta: { label: '订阅（准备中）', href: null },
    featured: true,
    lead: '包含 Free 的所有功能，外加：',
    features: [
      '每月 1,500 AI 积分',
      '500 次 / 月 API 查询',
      '尝鲜全球领先的 AI 模型',
      '零数据留存支持（ZDR）',
      '一站式服务接入方案',
      '工单支持',
    ],
  },
  {
    name: 'Pro',
    amount: '9.99',
    description: '专为高频调用与重度使用打造',
    unit: '/ 月',
    cta: { label: '订阅（准备中）', href: null },
    featured: false,
    lead: '包含 Plus 的所有功能，外加：',
    features: [
      '每月 5,000 AI 积分',
      '2,000 次 / 月 API 查询',
      '体验世界最强大的 AI 模型，从容应对重度调用',
      '抢先体验最新功能',
      '优先客户支持',
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="shell">
      <SiteHeader activePath="/pricing" />
      <main className="pr-main">
        <header className="pr-hero">
          <h1>定价</h1>
          <p>选择适合你的方案，随时升级或取消。</p>
        </header>

        <section className="pr-section" aria-labelledby="pr-section-title">
          <h2 id="pr-section-title" className="pr-section__title">
            订阅方案
          </h2>

          <div className="pr-grid">
            {plans.map((plan) => (
              <article
                className={plan.featured ? 'pr-card pr-card--featured' : 'pr-card'}
                key={plan.name}
              >
                <div className="pr-card__head">
                  <h3>{plan.name}</h3>
                  {plan.featured ? <span className="pr-badge">最受欢迎</span> : null}
                </div>
                <p className="pr-card__desc">{plan.description}</p>

                <p className="pr-price">
                  <span className="pr-price__symbol">$</span>
                  <span className="pr-price__amount">{plan.amount}</span>
                  <span className="pr-price__code">USD</span>
                </p>
                <p className="pr-price__unit">{plan.unit}</p>

                {plan.cta.href ? (
                  <Link className="pr-btn pr-btn--neutral" href={plan.cta.href}>
                    {plan.cta.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    className={plan.featured ? 'pr-btn pr-btn--solid' : 'pr-btn pr-btn--neutral'}
                    disabled
                  >
                    {plan.cta.label}
                  </button>
                )}

                <div className="pr-feats">
                  {plan.lead ? <p className="pr-feats__lead">{plan.lead}</p> : null}
                  <ul className="pr-feats__list">
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <CircleCheck size={17} aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <p className="pr-note">
            订阅功能正在准备中，暂时无法购买。服务由 Akarin Inc. 提供，适用
            <Link href={termsRoute}>《用户协议》</Link>、
            <Link href={privacyRoute}>《隐私政策》</Link>与
            <Link href={refundRoute}>《退款政策》</Link>。
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}