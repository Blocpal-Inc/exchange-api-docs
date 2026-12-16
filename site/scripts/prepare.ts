/**
 * Before `next dev` and `next build` (package.json): public/ made from the
 * repo's pages, so every file the site serves comes from there. public/ is
 * generated (gitignored) and written afresh each time:
 *   - images/ (logos, icons, the share card), as they are;
 *   - a Markdown copy of each page at <path>.md (/index.md for the home page);
 *   - /llms.txt, every page's copy by tab and group;
 *   - /search-index.json, what the search box searches;
 *   - /docs/index.html, which sends the old docs home (/docs/) to the new one;
 *   - a page at each docs.json redirect without an #anchor (a page that
 *     went), which sends its old address to the new one.
 * It stops first on a link to a page or heading the site doesn't have, and
 * says which calls in the OpenAPI file no page shows yet.
 *
 * Plain Node (24 strips the types): `node scripts/prepare.ts`.
 */
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { docPage, docsConfig, SOURCE_DIR } from '../src/content/source.ts';
import { deadLinks } from '../src/content/links.ts';
import { allCalls, olderAddresses } from '../src/content/openapi.ts';
import { llmsTxt, pageMarkdown } from '../src/content/markdown.ts';
import { searchIndex } from '../src/content/search.ts';
import { markdownHref, site } from '../src/content/site.ts';

const PUBLIC = path.resolve(process.cwd(), 'public');

const dead = deadLinks();
if (dead.length) {
  console.error(`Links to nothing (fix them, then build again):\n${dead.map((d) => `  ${d}`).join('\n')}`);
  process.exit(1);
}

const shown = new Set(
  site().pages.flatMap((p) => {
    const ref = docPage(p.name).openapi;
    return ref ? [ref, ...olderAddresses(ref)] : [];
  }),
);
const unshown = allCalls().filter((c) => !shown.has(c));
if (unshown.length) {
  console.warn(`In ${docsConfig().openapi.file} but on no page yet (give each a page, or list it in docs.json's openapi.leftOut):\n${unshown.map((c) => `  ${c}`).join('\n')}`);
}

rmSync(PUBLIC, { recursive: true, force: true });
const write = (href: string, text: string) => {
  const file = path.join(PUBLIC, ...href.split('/').filter(Boolean));
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, text);
};

const cfg = docsConfig();
cpSync(path.join(SOURCE_DIR, 'images'), path.join(PUBLIC, 'images'), { recursive: true });

const pages = site().pages;
for (const page of pages) write(markdownHref(page.href), `${pageMarkdown(page)}\n`);
write('/llms.txt', llmsTxt(cfg.url));
write('/search-index.json', JSON.stringify(searchIndex()));

const home = `${new URL(cfg.url).pathname.replace(/\/$/, '')}/`;
/** A page that sends its visitor on to `to` (a site path, maybe with an #anchor). */
const forward = (to: string) => {
  const [p, hash] = to.split('#') as [string, string | undefined];
  const href = `${home}${p.replace(/^\/|\/$/g, '')}${p === '/' ? '' : '/'}${hash ? `#${hash}` : ''}`;
  const canonical = `${cfg.url}${p === '/' ? '/' : `${p.replace(/\/$/, '')}/`}`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${cfg.name}</title><link rel="canonical" href="${canonical}"><meta http-equiv="refresh" content="0; url=${href}"><meta name="robots" content="noindex"></head><body><a href="${href}">${cfg.name}</a></body></html>\n`;
};

// the old site's docs home, /docs/, was the introduction: send links to it there
write('/docs/index.html', forward('/'));

// pages that went: their old addresses forward to where the call or text is now
const live = new Set(pages.map((p) => p.href));
for (const r of cfg.redirects ?? []) {
  if (r.source.includes('#')) continue;
  if (live.has(r.source)) throw new Error(`docs.json redirects ${r.source}, which is still a page`);
  write(`${r.source}/index.html`, forward(r.destination));
}

console.log(`public/: ${pages.length} pages' Markdown, llms.txt, the search index, images/ and the old addresses' forwarding pages.`);
