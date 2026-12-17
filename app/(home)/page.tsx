import Link from 'next/link';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Brain,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clapperboard,
  Copy,
  Eye,
  FlaskConical,
  History,
  Home,
  Layers,
  Pencil,
  Play,
  Plus,
  RefreshCw,
  Search,
  Settings,
  X,
} from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { HeroStage } from '@/components/hero-stage';
import { FeatureGrid } from '@/components/feature-grid';
import { Contributors } from '@/components/contributors';
import { getGuEarthStats } from '@/lib/github';
import type { Metadata } from 'next';
import { downloadRoute } from '@/lib/shared';
import { faqJsonLd, homeJsonLd, serializeJsonLd } from '@/lib/seo';
import { homeFaq } from './faq';

const plateLegend = [
  ['#f5222d', '消亡边界（碰撞/俯冲）'],
  ['#1677ff', '生长边界（张裂）'],
  ['#fa8c16', '转换边界（错断）'],
  ['#fa541c', '典型火山'],
  ['#faad14', '地震 M4.5+'],
  ['#fa8c16', '地震 M5.5+'],
  ['#f5222d', '地震 M7+'],
];

const labChapters = [
  {
    title: '第一章 · 地球的运动',
    entries: [
      ['太阳光照与晨昏线', '调日期与时刻，演示昼夜交替与极昼极夜'],
      ['太阳视运动轨迹', '站在地面看天空：日出日落方位与正午太阳方位'],
      ['黄赤交角可调探究', '拖动交角，观察直射点范围与五带变化'],
      ['自转速度与周期', '角速度线速度随纬度变化、恒星日与太阳日'],
      ['五带与直射点回归', '五带划分与界线，直射点随日期时刻移动'],
    ],
  },
  {
    title: '第二章 · 地球上的大气',
    entries: [
      ['热力环流', '海陆风、山谷风、城市风动画'],
      ['大气受热过程', '削弱作用与保温作用（温室效应）'],
      ['大气垂直分层', '各层高度-气温曲线与特征'],
    ],
  },
];

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default async function HomePage() {
  const stats = await getGuEarthStats();

  return (
    <div className="shell dark">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd(homeFaq)) }} />
      <SiteHeader />
      <HeroStage stats={stats} />
      <main className="features">
        <FeatureGrid>
          <article className="card mock-card">
            <div className="mock-visual" role="img" aria-label="EOQ 助手界面示例：对话、思考过程与模型输入框">
              <div className="ge-fit ge-drawer ge-eoq" aria-hidden="true">
                <div className="ge-drawer-head">
                  <span className="ge-heading">EOQ 助手</span>
                  <div className="ge-title-actions">
                    {[Plus, History, Settings, X].map((Icon, index) => (
                      <span className="ge-icon-button" key={index}><Icon size={16} /></span>
                    ))}
                  </div>
                </div>
                <div className="ge-eoq-body">
                  <div className="ge-user-message">珠峰和乔戈里峰相差多高？</div>
                  <div className="ge-assistant-message">
                    <div className="ge-reasoning"><Brain size={14} /><span>已思考 2s</span><ChevronRight size={14} /></div>
                    <div className="ge-answer">珠穆朗玛峰 <strong>8848.86 米</strong>，乔戈里峰 <strong>8611 米</strong>，两处已标在地图上，相差约 <strong>238 米</strong>。</div>
                    <div className="ge-message-actions"><span className="ge-icon-button"><Copy size={14} /></span><span className="ge-icon-button"><RefreshCw size={14} /></span></div>
                  </div>
                  <div className="ge-composer">
                    <div className="ge-composer-placeholder">问一问地球，例如：帮我找典型的流水侵蚀地貌</div>
                    <div className="ge-composer-toolbar">
                      <div className="ge-composer-options">
                        <span className="ge-context-meter">
                          <svg width="18" height="18" viewBox="0 0 24 24" className="ge-context-ring">
                            <circle cx="12" cy="12" r="10.5" fill="none" stroke="var(--ge-hairline)" strokeWidth="3" />
                            <circle cx="12" cy="12" r="10.5" fill="none" stroke="var(--ge-primary)" strokeWidth="3" strokeDasharray={21 * Math.PI} strokeDashoffset={21 * Math.PI * 0.97} strokeLinecap="round" />
                          </svg>
                          <span>3%</span>
                        </span>
                        <span className="ge-model">选择模型<ChevronUp size={14} /></span>
                      </div>
                      <span className="ge-send ge-send-disabled"><ArrowUp size={16} /></span>
                    </div>
                  </div>
                  <div className="ge-disclaimer">内容由 AI 生成，请注意甄别</div>
                </div>
              </div>
            </div>
            <h3>EOQ 智能助手</h3>
            <p>对着“地球”问一句，TA 带你去实地瞧一瞧。咕咕地球自研 Agent Harness 架构，让 AI 更懂你更精确。</p>
          </article>

          <article className="card mock-card">
            <div className="mock-visual" role="img" aria-label="板块运动与地震图例，包含三种板块边界、典型火山与三级地震震级">
              <div className="ge-legend" aria-hidden="true">
                <div className="ge-legend-title">图例</div>
                <div className="ge-legend-group">
                  {plateLegend.map(([color, label]) => (
                    <div className="ge-legend-item" key={label}>
                      <span className="ge-swatch" style={{ background: color }} />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <h3>最新的数据</h3>
            <p>从地理实验室一键打开“板块运动与地震”：实时获取地震等数据，AI讲解，帮助你更好地理解地球的奥秘。</p>
          </article>

          <article className="card mock-card">
            <div className="mock-visual" role="img" aria-label="相机仪表与工具栏：经度、纬度、高度、方向角和俯仰角">
              <div className="ge-instruments" aria-hidden="true">
                <div className="ge-camera-status">
                  {[
                    ['Lon', '105.0000°E'],
                    ['Lat', '35.0000°N'],
                    ['Alt', '15.00 Mm'],
                    ['Heading', '0.0°'],
                    ['Pitch', '-90.0°'],
                  ].map(([label, value]) => (
                    <div className="ge-status-item" key={label}>
                      <span className="ge-status-label">{label}</span>
                      <span className="ge-status-value">{value}</span>
                    </div>
                  ))}
                </div>
                <div className="ge-toolbar-group">
                  {[Home, Layers, FlaskConical, Clapperboard].map((Icon, index) => (
                    <span className={`ge-toolbar-button${index === 2 ? ' ge-toolbar-button-active' : ''}`} key={index}><Icon size={16} /></span>
                  ))}
                </div>
              </div>
            </div>
            <h3>仪表级信息</h3>
            <p>右下角是你的仪表盘，坐标与视角实时更新，随时随刻了解你的位置。</p>
          </article>

          <article className="card mock-card">
            <div className="mock-visual" role="img" aria-label="多源地点搜索示例：搜索框、高德搜索源与双行地点结果">
              <div className="ge-fit ge-search" aria-hidden="true">
                <div className="ge-search-bar">
                  <Search size={16} className="ge-search-icon" />
                  <span className="ge-search-input">珠穆朗玛峰</span>
                  <span className="ge-search-clear"><X size={14} /></span>
                  <span className="ge-search-provider">高德<ChevronDown size={14} /></span>
                </div>
                <div className="ge-search-dropdown">
                  <div className="ge-search-list">
                    {[
                      ['珠穆朗玛峰', '西藏自治区 · 日喀则市 · 定日县'],
                      ['珠穆朗玛峰国家级自然保护区', '西藏自治区 · 日喀则市 · 定日县'],
                      ['珠峰大本营', '西藏自治区 · 日喀则市 · 定日县'],
                    ].map(([name, region], index) => (
                      <div className={`ge-search-item${index === 0 ? ' ge-search-item-highlighted' : ''}`} key={name}>
                        <div className="ge-search-option">
                          <div className="ge-search-name">{name}</div>
                          <div className="ge-search-meta">{region}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <h3>多源检索</h3>
            <p>地名或坐标即输即搜，多源结果立刻列出，妈妈再也不怕我走丢了。</p>
          </article>

          <article className="card mock-card">
            <div className="mock-visual" role="img" aria-label="地理实验室：地球的运动、地球上的大气章节与教学模块">
              <div className="ge-fit ge-lab" aria-hidden="true">
                <div className="ge-lab-header"><span className="ge-lab-title">地理实验室</span><span className="ge-lab-close"><X size={14} /></span></div>
                <div className="ge-lab-grid">
                  {labChapters.map(chapter => (
                    <div className="ge-lab-chapter" key={chapter.title}>
                      <div className="ge-lab-chapter-title">{chapter.title}</div>
                      {chapter.entries.map(([name, description]) => (
                        <div className={`ge-lab-entry${name === '太阳光照与晨昏线' ? ' ge-lab-entry-active' : ''}`} key={name}>
                          <span className="ge-lab-entry-dot" />
                          <div className="ge-lab-entry-copy"><span className="ge-lab-entry-name">{name}</span><span className="ge-lab-entry-desc">{description}</span></div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <h3>超全的地理实验室</h3>
            <p>深度结合中国高中地理必修、选修课标内容，大气环流、温度带、地貌地形等专题，咕咕地球应有尽有。</p>
          </article>

          <article className="card mock-card">
            <div className="mock-visual" role="img" aria-label="教学场景界面示例：保存画面、场景卡片与逐幕播放">
              <div className="ge-fit ge-drawer ge-scenes" aria-hidden="true">
                <div className="ge-drawer-head"><span className="ge-heading">教学场景</span><span className="ge-close"><X size={16} /></span></div>
                <div className="ge-scenes-body">
                  <span className="ge-button ge-button-primary"><Plus size={16} />保存当前画面为场景</span>
                  <div className="ge-scene-list">
                    <div className="ge-scene-item">
                      <div className="ge-scene-main">
                        <div className="ge-scene-title"><span className="ge-scene-order">1</span><span className="ge-scene-name">场景 1</span></div>
                        <div className="ge-scene-meta">停留 6 秒 · 4 秒飞行</div>
                      </div>
                      <div className="ge-scene-actions">
                        {[Eye, Pencil, ArrowUp, ArrowDown, X].map((Icon, index) => (
                          <span className={`ge-scene-action${index === 2 || index === 3 ? ' ge-action-disabled' : ''}`} key={index}><Icon size={14} /></span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="ge-scene-footer"><span className="ge-button ge-button-primary"><Play size={16} />逐幕播放</span><span className="ge-button">自动播放</span></div>
                </div>
              </div>
            </div>
            <h3>教学场景</h3>
            <p>让 AI 做好教学场景设计，排好停留与飞行时长，逐幕播放就是一节微课，帮助老师减少负担。</p>
          </article>
        </FeatureGrid>

        <Contributors />

        <section className="home-faq" aria-labelledby="home-faq-title">
          <span className="community__eyebrow">常见问题</span>
          <h2 id="home-faq-title">关于咕咕地球</h2>
          <div className="home-faq__list">
            {homeFaq.map((item) => (
              <div className="an-faq__item" key={item.question}>
                <h3>{item.question}</h3>
                <p className="an-faq__answer">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="card cta">
          <h2>不要再让旧识成为你的累赘</h2>
          <p>咕咕地球现已开放 OSS 版本，欢迎下载使用。</p>
          <div className="hero-actions">
            <Link className="text-link" href={downloadRoute}>下载咕咕地球 <ArrowUpRight size={15} aria-hidden="true" /></Link>
            <Link className="text-link" href="/docs">使用文档（建设中） <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
