import Link from 'next/link';
import type { ComponentProps } from 'react';
import type { MDXComponents } from 'mdx/types';

function LegalLink({ href = '', children, ...props }: ComponentProps<'a'>) {
  if (href.startsWith('/')) {
    return (
      <Link href={href} className="lg-link" {...props}>
        {children}
      </Link>
    );
  }

  if (href.startsWith('#')) {
    return (
      <a href={href} className="lg-link" {...props}>
        {children}
      </a>
    );
  }

  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className="lg-link"
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      {...props}
    >
      {children}
    </a>
  );
}

function LegalTable(props: ComponentProps<'table'>) {
  return (
    <div className="lg-table-wrap">
      <table {...props} />
    </div>
  );
}

export function getLegalMDXComponents(components?: MDXComponents) {
  return {
    a: LegalLink,
    table: LegalTable,
    ...components,
  } satisfies MDXComponents;
}
