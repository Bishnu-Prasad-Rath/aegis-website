import {
  type AnchorHTMLAttributes,
  type BlockquoteHTMLAttributes,
  type HTMLAttributes,
  type TdHTMLAttributes,
  type ThHTMLAttributes,
} from 'react';
import { Link } from 'react-router-dom';
import { CodeBlock } from '@/components/typography/CodeBlock';

export function MdxH1({ children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h1 className="text-4xl font-medium tracking-tight text-primary mb-6 mt-0" {...props}>
      {children}
    </h1>
  );
}

export function MdxH2({ children, id, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      id={id}
      className="text-2xl font-medium tracking-tight text-primary mt-12 mb-4 pb-2 border-b border-border scroll-mt-24 group"
      {...props}
    >
      {children}
      {id && (
        <a
          href={`#${id}`}
          aria-label="Anchor link"
          className="ml-2 opacity-0 group-hover:opacity-100 text-muted hover:text-primary transition-opacity"
        >
          #
        </a>
      )}
    </h2>
  );
}

export function MdxH3({ children, id, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      id={id}
      className="text-xl font-medium tracking-tight text-primary mt-8 mb-3 scroll-mt-24 group"
      {...props}
    >
      {children}
      {id && (
        <a
          href={`#${id}`}
          aria-label="Anchor link"
          className="ml-2 opacity-0 group-hover:opacity-100 text-muted hover:text-primary transition-opacity text-base"
        >
          #
        </a>
      )}
    </h3>
  );
}

export function MdxP({ children, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className="text-secondary leading-relaxed mb-6" {...props}>
      {children}
    </p>
  );
}

export function MdxA({ children, href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href?.startsWith('/')) {
    return (
      <Link
        to={href}
        className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary transition-colors"
      >
        {children}
      </Link>
    );
  }
  const isExternal = href?.startsWith('http');
  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary transition-colors"
      {...props}
    >
      {children}
    </a>
  );
}

export function MdxUL({ children, ...props }: HTMLAttributes<HTMLUListElement>) {
  return (
    <ul className="list-disc pl-6 text-secondary leading-relaxed mb-6 space-y-2 marker:text-muted" {...props}>
      {children}
    </ul>
  );
}

export function MdxOL({ children, ...props }: HTMLAttributes<HTMLOListElement>) {
  return (
    <ol className="list-decimal pl-6 text-secondary leading-relaxed mb-6 space-y-2 marker:text-muted" {...props}>
      {children}
    </ol>
  );
}

export function MdxBlockquote({ children, ...props }: BlockquoteHTMLAttributes<HTMLQuoteElement>) {
  return (
    <blockquote
      className="my-6 border-l-2 border-primary/50 bg-surface/60 pl-4 pr-4 py-3 text-secondary rounded-r-md [&_p]:mb-0"
      {...props}
    >
      {children}
    </blockquote>
  );
}

export function MdxHR(props: HTMLAttributes<HTMLHRElement>) {
  return <hr className="my-10 border-border" {...props} />;
}

export function MdxTable({ children, ...props }: HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="my-6 w-full overflow-x-auto rounded-lg border border-border bg-surface">
      <table className="w-full border-collapse text-left text-sm" {...props}>
        {children}
      </table>
    </div>
  );
}

export function MdxThead({ children, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead className="border-b border-border bg-elevated/80 font-mono text-[11px] uppercase tracking-wider text-secondary" {...props}>
      {children}
    </thead>
  );
}

export function MdxTbody({ children, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tbody className="divide-y divide-border/70 text-secondary" {...props}>
      {children}
    </tbody>
  );
}

export function MdxTr({ children, ...props }: HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr className="transition-colors hover:bg-elevated/30" {...props}>
      {children}
    </tr>
  );
}

export function MdxTh({ children, ...props }: ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th scope="col" className="px-4 py-3 font-medium text-primary whitespace-nowrap" {...props}>
      {children}
    </th>
  );
}

export function MdxTd({ children, ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td className="px-4 py-3 align-top leading-relaxed" {...props}>
      {children}
    </td>
  );
}

export function MdxKbd({ children, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <kbd
      className="inline-flex items-center rounded border border-border bg-elevated px-1.5 py-0.5 font-mono text-[11px] text-primary shadow-[inset_0_-1px_0_rgb(var(--border))]"
      {...props}
    >
      {children}
    </kbd>
  );
}

/* Inline code only — Shiki block code carries data-language / data-theme and passes through untouched */
export function MdxCode({ children, ...props }: HTMLAttributes<HTMLElement>) {
  const className = typeof props.className === 'string' ? props.className : '';
  const hasShikiAttr =
    'data-language' in props ||
    'data-theme' in props ||
    className.includes('language-');

  if (hasShikiAttr) {
    return <code {...props}>{children}</code>;
  }

  return (
    <code
      className="bg-elevated text-primary px-1.5 py-0.5 rounded text-[0.875em] font-mono border border-border"
      {...props}
    >
      {children}
    </code>
  );
}

export function MdxPre({ children, ...props }: HTMLAttributes<HTMLPreElement>) {
  return <CodeBlock {...props}>{children}</CodeBlock>;
}
