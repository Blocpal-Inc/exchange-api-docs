import { endpointOf } from './endpoint.ts';
import { docPage, headingsOf } from './source.ts';
import { mdxToMarkdown } from './markdown.ts';
import { site } from './site.ts';

/**
 * The search box's index, built with the site and searched in the browser
 * (/search-index.json): each page's title, group, headings and plain text.
 */

export interface SearchSection {
  id: string;
  title: string;
  text: string;
}

export interface SearchEntry {
  href: string;
  title: string;
  group: string;
  tab: string;
  method?: string;
  /** The text before the first heading. */
  text: string;
  sections: SearchSection[];
}

/** Markdown as words: no code, no link targets, no markup. */
function plain(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/`/g, '')
    .replace(/\\(?=[<>])/g, '')
    // _emphasis_ marks go; an underscore inside a name (USER_DATA, listenKey_id) stays.
    .replace(/(^|\W)_+|_+(?=\W|$)/g, '$1')
    .replace(/[*>#|]/g, ' ')
    .replace(/^\s*-{3,}\s*$/gm, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function searchIndex(): SearchEntry[] {
  return site().pages.map((page) => {
    const p = docPage(page.name);
    if (p.openapi) {
      // an endpoint: its address and parameters, then its notes, as one text
      const e = endpointOf(page);
      const words = [p.description, `${e.op.method} ${e.op.path}`, ...e.older, ...e.query.map((f) => f.name), e.notes.intro, e.notes.paramNotes, e.notes.responseNotes, e.notes.more];
      return { href: page.href, title: page.title, group: page.group, tab: page.tab, method: page.method, text: plain(words.join(' ')), sections: [] };
    }
    const heads = headingsOf(p.body);
    // the body cut at each ## / ### heading, outside code
    const chunks: string[] = [''];
    let fenced = false;
    for (const line of p.body.split('\n')) {
      if (line.trim().startsWith('```')) fenced = !fenced;
      if (!fenced && /^(##|###)\s/.test(line.trim())) chunks.push('');
      else chunks[chunks.length - 1] += `${line}\n`;
    }
    return {
      href: page.href,
      title: page.title,
      group: page.group,
      tab: page.tab,
      method: page.method,
      text: plain(`${p.description} ${mdxToMarkdown(chunks[0]!)}`),
      sections: heads.map((h, i) => ({ id: h.id, title: h.text, text: plain(mdxToMarkdown(chunks[i + 1] ?? '')) })),
    };
  });
}
