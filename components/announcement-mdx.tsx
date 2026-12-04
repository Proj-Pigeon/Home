import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import type { MDXComponents } from 'mdx/types';
import { AlertTriangle, ArrowUpRight, Info, Sparkles } from 'lucide-react';

export function Summary({
  label = '公告要点',
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <section className="an-summary" aria-label={label}>
      <dl className="an-summary__list">{children}</dl>
    </section>
  );
}

export function SummaryItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="an-summary__item">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function Notice({
  title,
  variant = 'info',
  children,
}: {
  title?: string;
  variant?: 'info' | 'neutral' | 'warn';
  children: ReactNode;
}) {
  const Icon = variant === 'warn' ? AlertTriangle : variant === 'neutral' ? Sparkles : Info;

  return (
    <aside
      className={`an-callout${variant !== 'info' ? ` an-callout--${variant}` : ''}`}
      aria-label={title ?? '提示'}
    >
      {title ? (
        <div className="an-callout__head">
          <Icon size={16} strokeWidth={2} aria-hidden="true" />
          <span>{title}</span>
        </div>
      ) : null}
      <div className="an-callout__body">{children}</div>
    </aside>
  );
}

export function Faq({ children }: { children: ReactNode }) {
  return <div className="an-faq">{children}</div>;
}

export function FaqItem({ question, children }: { question: string; children: ReactNode }) {
  return (
    <div className="an-faq__item">
      <h3>{question}</h3>
      <div className="an-faq__answer">{children}</div>
    </div>
  );
}

export function Signoff({
  author,
  date,
  children,
}: {
  author?: string;
  date?: string;
  children: ReactNode;
}) {
  return (
    <footer className="an-signoff">
      <div className="an-signoff__body">{children}</div>
      {author || date ? (
        <p className="an-signoff__by">
          {author ? <strong>{author}</strong> : null}
          {date ? <span>{date}</span> : null}
        </p>
      ) : null}
    </footer>
  );
}

export function ActionLinks({ children }: { children: ReactNode }) {
  return <div className="an-inline-actions">{children}</div>;
}

export function ActionLink({ href, children }: { href: string; children: ReactNode }) {
  const external = /^https?:\/\//.test(href);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className="an-footer-link">
        {children}
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    );
  }
  return (
    <Link href={href} className="an-footer-link">
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
    </Link>
  );
}

function AnnouncementLink({ href = '', children, ...props }: ComponentProps<'a'>) {
  if (href.startsWith('/')) {
    return (
      <Link href={href} className="an-link" {...props}>
        {children}
      </Link>
    );
  }

  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className="an-link"
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      {...props}
    >
      {children}
    </a>
  );
}

export function getAnnouncementMDXComponents(components?: MDXComponents) {
  return {
    a: AnnouncementLink,
    Summary,
    SummaryItem,
    Notice,
    Faq,
    FaqItem,
    Signoff,
    ActionLinks,
    ActionLink,
    ...components,
  } satisfies MDXComponents;
}
