import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import type { ThemeChoice } from '@/lib/theme-boot';

/**
 * The docs' one source: the repo around site/. docs.json (navigation,
 * logos, footer, the 404 text), index.mdx and the pages in docs/*.md.
 * Both the Next build and scripts/prepare.ts (plain Node, its types
 * stripped) read it through these modules, so every import here names its
 * file with `.ts` and imports types with `import type`.
 */
export const SOURCE_DIR = path.resolve(process.cwd(), '..');

export interface FooterColumn {
  header: string;
  items: { label: string; href: string }[];
}

export interface ConfigTab {
  tab: string;
  groups: { group: string; pages: string[] }[];
}

export interface DocsConfig {
  name: string;
  description: string;
  /** Where the site is published, for the share card's address. */
  url: string;
  logo: { light: string; dark: string; href: string };
  favicon: string;
  social: string;
  /**
   * The exchange's OpenAPI file (repo-relative), the address its examples
   * call, and the calls kept off the site (`METHOD /path`).
   */
  openapi: { file: string; server: string; leftOut?: string[] };
  appearance: { default: ThemeChoice };
  background: { color: { light: string; dark: string } };
  errors: { '404': { title: string; description: string } };
  footer: { links: FooterColumn[] };
  navigation: { tabs: ConfigTab[] };
  /** Old addresses that moved, an #anchor included: `/docs/rest-api#order-book` to `/docs/rest-api/order-book`. */
  redirects?: { source: string; destination: string }[];
}

const cache = new Map<string, unknown>();
function once<T>(key: string, make: () => T): T {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key) as T;
}

export function readSource(file: string): string {
  return readFileSync(path.join(SOURCE_DIR, file), 'utf8').replace(/\r\n/g, '\n');
}

export function docsConfig(): DocsConfig {
  return once('docs.json', () => JSON.parse(readSource('docs.json')) as DocsConfig);
}

export interface DocPage {
  /** The page's name in docs.json: `docs/rest-api`, `index`. */
  name: string;
  /** Its file: `<name>.mdx` (Markdown with the card and callout components) or `<name>.md` (plain Markdown). */
  file: string;
  format: 'md' | 'mdx';
  title: string;
  description: string;
  /** An endpoint's HTTP method, shown as a pill in the menu and search: its `openapi` call's, else `method:`. */
  method?: string;
  /** An endpoint's call in the OpenAPI file (`openapi: GET /api/v3/depth`): the page shows its parameters and answer. */
  openapi?: string;
  /** An endpoint's security type (`security: TRADE`): what a request needs beside its parameters. NONE if left out. */
  security?: string;
  /** The text after its frontmatter. */
  body: string;
}

export function docPage(name: string): DocPage {
  return once(`page:${name}`, () => {
    const format = existsSync(path.join(SOURCE_DIR, `${name}.mdx`)) ? 'mdx' : 'md';
    const file = `${name}.${format}`;
    const text = readSource(file);
    const m = /^---\n([\s\S]*?)\n---\n?/.exec(text);
    if (!m) throw new Error(`${file} has no frontmatter (title, description)`);
    const front = (YAML.parse(m[1]!) ?? {}) as { title?: string; description?: string; method?: string; openapi?: string; security?: string };
    if (!front.title) throw new Error(`${file} has no title`);
    if (front.openapi && !/^(GET|POST|PUT|DELETE) \/\S*$/.test(front.openapi)) throw new Error(`${file}: openapi is "METHOD /path", not "${front.openapi}"`);
    const method = front.openapi?.split(' ')[0] ?? front.method?.toUpperCase();
    return { name, file, format, title: front.title, description: front.description ?? '', method, openapi: front.openapi, security: front.security?.toUpperCase(), body: text.slice(m[0].length) };
  });
}

/**
 * A heading's anchor, made the way the old docs site made them, so links
 * out there keep landing: lower case, anything that isn't a letter, digit,
 * underscore, hyphen or space dropped, then each space a hyphen
 * (`signed-trade-and-user_data-endpoint-security`, `new-order--trade`).
 */
export function slugify(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}\s_-]/gu, '')
    .replace(/\s/g, '-');
}

/**
 * Prose quotes as the pages set them: ’ for an apostrophe, “ ” for double
 * quotes. For the pages' text, headings and descriptions; code keeps its own.
 */
export function smartQuotes(text: string): string {
  return text
    .replace(/([\p{L}\p{N}])'/gu, '$1’')
    .replace(/(^|[\s([{])"/gu, '$1“')
    .replace(/"/g, '”');
}

export interface Heading {
  depth: 2 | 3;
  text: string;
  id: string;
}

/** The page's ## and ### headings in order, with their anchors (a repeat gets -1, -2). */
export function headingsOf(body: string): Heading[] {
  const out: Heading[] = [];
  const seen = new Map<string, number>();
  let fenced = false;
  for (const raw of body.split('\n')) {
    const line = raw.trim();
    if (line.startsWith('```')) {
      fenced = !fenced;
      continue;
    }
    if (fenced) continue;
    const m = /^(##|###)\s+(.+?)\s*#*$/.exec(line);
    if (!m) continue;
    const text = smartQuotes(m[2]!.replace(/[`*]|\\(?=[<>])/g, ''));
    out.push({ depth: m[1] === '##' ? 2 : 3, text, id: uniqueId(slugify(text), seen) });
  }
  return out;
}

export function uniqueId(base: string, seen: Map<string, number>): string {
  const n = seen.get(base);
  seen.set(base, (n ?? -1) + 1);
  return n === undefined ? base : `${base}-${n + 1}`;
}
