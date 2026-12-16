/**
 * Before `next dev` and `next build` (package.json): public/ made from the
 * repo's pages, so every file the site serves comes from there. public/ is
 * generated (gitignored) and written afresh each time:
 *   - images/ (logos, icons, the share card), as they are;
 *   - a Markdown copy of each page at <path>.md (/index.md for the home page);
 *   - /llms.txt, every page's copy by tab and group;
 *   - /search-index.json, what the search box searches;
 *   - /docs/index.html, which sends the old docs home (/docs/) to the new one.
 * It stops first on a link to a page or heading the site doesn't have.
 *
 * Plain Node (24 strips the types): `node scripts/prepare.ts`.
 */
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { docsConfig, SOURCE_DIR } from '../src/content/source.ts';
import { deadLinks } from '../src/content/links.ts';
import { llmsTxt, pageMarkdown } from '../src/content/markdown.ts';
import { searchIndex } from '../src/content/search.ts';
import { markdownHref, site } from '../src/content/site.ts';

const PUBLIC = path.resolve(process.cwd(), 'public');

const dead = deadLinks();
if (dead.length) {
  console.error(`Links to nothing (fix them, then build again):\n${dead.map((d) => `  ${d}`).join('\n')}`);
  process.exit(1);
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

// the old site's docs home, /docs/, was the introduction: send links to it there
const home = `${new URL(cfg.url).pathname.replace(/\/$/, '')}/`;
write(
  '/docs/index.html',
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${cfg.name}</title><link rel="canonical" href="${cfg.url}/"><meta http-equiv="refresh" content="0; url=${home}"><meta name="robots" content="noindex"></head><body><a href="${home}">${cfg.name}</a></body></html>\n`,
);

console.log(`public/: ${pages.length} pages' Markdown, llms.txt, the search index, images/ and the /docs/ redirect.`);
