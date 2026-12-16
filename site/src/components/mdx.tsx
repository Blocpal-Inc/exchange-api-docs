import type { ComponentProps, ReactNode } from 'react';
import Link from 'next/link';
import { evaluate } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import remarkGfm from 'remark-gfm';
import { AlertTriangle, Bell, Code2, Info, Lightbulb, Link as LinkIcon, Radio, Wallet, type LucideIcon } from 'lucide-react';
import { headingsOf, smartQuotes } from '@/content/source';
import { rehypeHighlight } from '@/lib/highlight';
import { CopyButton } from './CopyButton';

// An MDAST node, as much as the heading walk reads.
interface MdNode {
  type: string;
  depth?: number;
  value?: string;
  data?: Record<string, unknown>;
  children?: MdNode[];
}

/**
 * The ## and ### headings get the anchors headingsOf gave them, in order,
 * so the page, its "On this page" list, the search and the link check all
 * use the same ones. Text gets its typographic quotes on the way.
 */
function remarkHeadingIds(body: string) {
  return () => (tree: MdNode) => {
    const ids = headingsOf(body).map((h) => h.id);
    let next = 0;
    const walk = (node: MdNode) => {
      if (node.type === 'heading' && (node.depth === 2 || node.depth === 3)) {
        const id = ids[next++];
        if (!id) throw new Error('A heading the anchor list missed');
        node.data = { ...node.data, hProperties: { id } };
      }
      if (node.type === 'text' && node.value) node.value = smartQuotes(node.value);
      node.children?.forEach(walk);
    };
    walk(tree);
    if (next !== ids.length) throw new Error(`Found ${next} headings, expected ${ids.length}`);
  };
}

/** The card icons a page can name (index.mdx's `icon="…"`). */
const ICONS: Record<string, LucideIcon> = {
  code: Code2,
  radio: Radio,
  bell: Bell,
  wallet: Wallet,
};

function Heading({ as: Tag, id, children }: { as: 'h2' | 'h3'; id?: string; children?: ReactNode }) {
  return (
    <Tag id={id} className="group relative">
      {id && (
        <a
          href={`#${id}`}
          aria-label="Link to this section"
          className="absolute -left-7 top-1/2 hidden size-6 -translate-y-1/2 place-items-center rounded-md text-faint opacity-0 transition-opacity duration-150 hover:text-fg group-hover:opacity-100 focus-visible:opacity-100 lg:grid"
        >
          <LinkIcon aria-hidden className="size-3.5" strokeWidth={2} />
        </a>
      )}
      {children}
    </Tag>
  );
}

function Anchor({ href = '', children, className }: ComponentProps<'a'>) {
  if (href.startsWith('/') || href.startsWith('#')) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

function Pre(props: ComponentProps<'pre'> & { 'data-code'?: string; 'data-lang'?: string }) {
  const { 'data-code': code = '', 'data-lang': lang = '', ...rest } = props;
  return (
    <div className="not-prose group relative overflow-hidden rounded-2xl border border-panel-line bg-panel">
      {lang && <div className="px-4 pt-2.5 text-xs font-medium text-muted">{lang}</div>}
      <CopyButton text={code} label="Copy code" className="absolute right-2.5 top-1.5" />
      <div className={`m-0.5 overflow-x-auto rounded-[14px] bg-code px-4 py-3.5 ${lang ? 'mt-1.5' : ''}`}>
        <pre {...rest} className={`${rest.className ?? ''} code w-max min-w-full pr-8`} />
      </div>
    </div>
  );
}

function Card({ title, icon, href, children }: { title: string; icon?: string; href?: string; children?: ReactNode }) {
  const Icon = icon ? ICONS[icon] : undefined;
  if (icon && !Icon) throw new Error(`No icon called "${icon}": use one of ${Object.keys(ICONS).join(', ')} (site/src/components/mdx.tsx)`);
  const body = (
    <>
      {Icon && <Icon aria-hidden className="size-6 text-primary" strokeWidth={1.75} />}
      <div className={`text-base font-semibold text-fg ${Icon ? 'mt-4' : ''}`}>{title}</div>
      <div className="mt-1 text-base leading-6 text-muted [&>p]:m-0">{children}</div>
    </>
  );
  const box = 'card block rounded-2xl border border-line p-6 no-underline';
  return href ? (
    <Anchor href={href} className={`${box} transition-[border-color] duration-150 hover:border-primary`}>
      {body}
    </Anchor>
  ) : (
    <div className={box}>{body}</div>
  );
}

function CardGroup({ cols = 2, children }: { cols?: number; children?: ReactNode }) {
  return <div className={`grid gap-4 pt-2 ${cols >= 2 ? 'sm:grid-cols-2' : ''}`}>{children}</div>;
}

function Steps({ children }: { children?: ReactNode }) {
  return <div className="steps [counter-reset:step]">{children}</div>;
}

function Step({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="step relative pb-8 pl-12 [counter-increment:step] last:pb-0">
      <div className="step-line absolute bottom-0 left-[13px] top-9 w-px bg-line" />
      <div className="absolute left-0 top-0 grid size-7 place-items-center rounded-full bg-wash text-sm font-semibold text-fg before:content-[counter(step)]" />
      <div className="pt-0.5 text-base font-semibold leading-6 text-fg">{title}</div>
      <div className="mt-2 space-y-4 [&>*:first-child]:mt-0">{children}</div>
    </div>
  );
}

const CALLOUTS = {
  Note: { Icon: Info, tone: 'border-[color-mix(in_srgb,#3b82f6_22%,transparent)] bg-[color-mix(in_srgb,#3b82f6_6%,var(--bg))] [&_svg]:text-[#3b82f6]' },
  Tip: { Icon: Lightbulb, tone: 'border-[color-mix(in_srgb,#16a34a_22%,transparent)] bg-[color-mix(in_srgb,#16a34a_6%,var(--bg))] [&_svg]:text-[#16a34a]' },
  Warning: { Icon: AlertTriangle, tone: 'border-[color-mix(in_srgb,#d97706_26%,transparent)] bg-[color-mix(in_srgb,#d97706_7%,var(--bg))] [&_svg]:text-[#d97706]' },
} as const;

function callout(kind: keyof typeof CALLOUTS) {
  const { Icon, tone } = CALLOUTS[kind];
  function Callout({ children }: { children?: ReactNode }) {
    return (
      <div className={`flex gap-3 rounded-2xl border px-5 py-4 text-[15px] leading-6 ${tone}`}>
        <Icon aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
        <div className="min-w-0 space-y-3 text-text [&>p]:m-0">{children}</div>
      </div>
    );
  }
  return Callout;
}

const COMPONENTS = {
  h2: (p: ComponentProps<'h2'>) => <Heading as="h2" {...p} />,
  h3: (p: ComponentProps<'h3'>) => <Heading as="h3" {...p} />,
  a: Anchor,
  pre: Pre,
  table: (p: ComponentProps<'table'>) => (
    <div className="overflow-x-auto">
      <table {...p} />
    </div>
  ),
  Card,
  CardGroup,
  Steps,
  Step,
  Note: callout('Note'),
  Tip: callout('Tip'),
  Warning: callout('Warning'),
};

/** A page as React, built once when the site is: an .mdx page with its components, a .md page as plain Markdown. */
export async function MdxBody({ body, format }: { body: string; format: 'md' | 'mdx' }) {
  const { default: Content } = await evaluate(body, {
    ...runtime,
    format,
    remarkPlugins: [remarkGfm, remarkHeadingIds(body)],
    rehypePlugins: [rehypeHighlight],
  });
  return <Content components={COMPONENTS} />;
}
