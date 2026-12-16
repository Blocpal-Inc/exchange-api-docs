import { endpointOf } from './endpoint.ts';
import type { Field } from './openapi.ts';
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

const cell = (text = '') => text.replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ');

/** Fields as a table, an object's own fields under it by their dotted names; an answer's have no Required column. */
function fieldTable(fields: Field[], asked = true): string {
  const rows: string[] = [];
  const add = (fs: Field[], prefix: string) => {
    for (const f of fs) {
      const extra = [f.enum ? `One of: ${f.enum.map((v) => `\`${String(v)}\``).join(', ')}.` : '', f.default !== undefined ? `Default ${String(f.default)}.` : ''];
      const required = asked ? ` ${f.required ? 'yes' : 'no'} |` : '';
      rows.push(`| \`${prefix}${f.name}\` | ${f.type}${f.location ? ` (${f.location})` : ''} |${required} ${cell([f.description, ...extra].filter(Boolean).join(' '))} |`);
      if (f.children) add(f.children, `${prefix}${f.name}.`);
    }
  };
  add(fields, '');
  const head = asked ? ['| Name | Type | Required | Description |', '| --- | --- | --- | --- |'] : ['| Name | Type | Description |', '| --- | --- | --- |'];
  return [...head, ...rows].join('\n');
}

/** An endpoint page as Markdown: its call, what a request needs, its parameters and answer, with the page's notes. */
function endpointMarkdown(page: SitePage): string {
  const e = endpointOf(page);
  const answer = e.op.responses.find((r) => r.status === '200');
  const out = [`\`${e.op.method} ${e.server}${e.op.path}\``];
  if (e.older.length) out.push('', `Also at ${e.older.map((r) => `\`${r.split(' ')[1]}\``).join(', ')}, its older address.`);
  if (e.notes.intro) out.push('', e.notes.intro);
  if (e.auth.length) {
    out.push('', '## Authorization', '', `Security type \`${e.security}\`: ${e.signed ? 'send your API key, and sign the request with your secret key' : 'send your API key'} ([how](/docs/authentication#endpoint-security-type)).`, '', fieldTable(e.auth));
  }
  if (e.query.length || e.notes.paramNotes) {
    out.push('', '## Query parameters');
    if (e.query.length) out.push('', fieldTable(e.query));
    if (e.notes.paramNotes) out.push('', e.notes.paramNotes);
  }
  out.push('', '## Response');
  if (answer?.fields.length) out.push('', fieldTable(answer.fields, false));
  if (e.notes.responseNotes) out.push('', e.notes.responseNotes);
  const examples = e.notes.examples.length ? e.notes.examples : answer?.example !== undefined ? [{ name: 'Example', code: JSON.stringify(answer.example, null, 2), lang: 'json' }] : [];
  for (const x of examples) out.push('', ...(examples.length > 1 ? [`### ${x.name}`, ''] : []), `\`\`\`${x.lang}`, x.code, '```');
  if (e.notes.more) out.push('', e.notes.more);
  return out.join('\n');
}

export function pageMarkdown(page: SitePage): string {
  const p = docPage(page.name);
  const body = p.openapi ? endpointMarkdown(page) : p.format === 'mdx' ? mdxToMarkdown(p.body) : p.body.trim();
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
