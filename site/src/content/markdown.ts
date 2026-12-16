import { docPage, docsConfig } from './source.ts';
import { markdownHref, site, type SitePage } from './site.ts';

/**
 * Each page as plain Markdown: what "Copy page" copies, what "View as
 * Markdown" opens (<path>.md), and what llms.txt lists. An .mdx page's
 * components become Markdown (a card a link, a step a numbered heading, a
 * callout a quote); a .md page is already plain.
 */

const ATTR = (tag: string, name: string) => new RegExp(`${name}="([^"]*)"`).exec(tag)?.[1];

/** The block's lines moved left by their shared indent. */
function dedent(lines: string[]): string[] {
  const pads = lines.filter((l) => l.trim()).map((l) => /^\s*/.exec(l)![0].length);
  const cut = pads.length ? Math.min(...pads) : 0;
  return lines.map((l) => l.slice(cut));
}

export function mdxToMarkdown(body: string): string {
  const lines = body.split('\n');
  const out: string[] = [];
  let step = 0;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!;
    const t = line.trim();
    if (/^<\/?(CardGroup|Steps)\b[^>]*>$/.test(t)) {
      if (t.startsWith('<Steps')) step = 0;
      continue;
    }
    const open = /^<(Card|Step|Note|Tip|Warning)\b([^>]*)>(.*)$/.exec(t);
    if (!open) {
      out.push(line);
      continue;
    }
    const [, tag, attrs, rest] = open as unknown as [string, string, string, string];
    // the block's lines, to its closing tag
    const inner: string[] = [];
    const closing = `</${tag}>`;
    if (rest.includes(closing)) inner.push(rest.slice(0, rest.indexOf(closing)));
    else {
      if (rest.trim()) inner.push(rest);
      while (++i < lines.length && !lines[i]!.trim().startsWith(closing)) inner.push(lines[i]!);
    }
    const content = dedent(inner).join('\n').trim();
    if (tag === 'Card') {
      const title = ATTR(attrs, 'title') ?? '';
      const href = ATTR(attrs, 'href');
      out.push(`- ${href ? `[${title}](${href})` : `**${title}**`}: ${content.replace(/\s*\n\s*/g, ' ')}`);
    } else if (tag === 'Step') {
      out.push(`### ${++step}. ${ATTR(attrs, 'title') ?? ''}`, '', content, '');
    } else {
      out.push(content.split('\n').map((l, n) => `> ${n === 0 ? `**${tag}:** ` : ''}${l}`.trimEnd()).join('\n'), '');
    }
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

export function pageMarkdown(page: SitePage): string {
  const p = docPage(page.name);
  const body = p.format === 'mdx' ? mdxToMarkdown(p.body) : p.body.trim();
  return [`# ${p.title}`, '', ...(p.description ? [`> ${p.description}`, ''] : []), body].join('\n');
}

/** /llms.txt: the site's name, its summary, and every page's Markdown copy by tab and group. */
export function llmsTxt(base: string): string {
  const cfg = docsConfig();
  const out = [`# ${cfg.name}`, '', `> ${cfg.description}`];
  for (const tab of site().tabs) {
    for (const g of tab.groups) {
      out.push('', `## ${tab.tab}: ${g.group}`, '');
      for (const p of g.pages) out.push(`- [${p.title}](${base}${markdownHref(p.href)})${p.description ? `: ${p.description.replace(/\s+/g, ' ')}` : ''}`);
    }
  }
  return `${out.join('\n')}\n`;
}
