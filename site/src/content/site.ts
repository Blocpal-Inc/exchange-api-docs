import { docPage, docsConfig } from './source.ts';

/**
 * Every page of the site, from docs.json's navigation. A page lives at its
 * file's path (`index` is `/`, `docs/rest-api` is /docs/rest-api), the
 * addresses the old docs site used, so links out there keep working.
 */

export interface SitePage {
  href: string;
  /** Its name in docs.json, the file without .md or .mdx. */
  name: string;
  title: string;
  description: string;
  method?: string;
  group: string;
  tab: string;
}

export interface SiteGroup {
  group: string;
  pages: SitePage[];
}

export interface SiteTab {
  tab: string;
  href: string;
  groups: SiteGroup[];
}

export interface Site {
  tabs: SiteTab[];
  pages: SitePage[];
}

let built: Site | null = null;

export function site(): Site {
  if (built) return built;
  const taken = new Set<string>();
  const tabs: SiteTab[] = docsConfig().navigation.tabs.map((t) => {
    const groups = t.groups.map((g) => ({
      group: g.group,
      pages: g.pages.map((name): SitePage => {
        const p = docPage(name);
        const href = name === 'index' ? '/' : `/${name}`;
        if (taken.has(href)) throw new Error(`docs.json lists ${name} twice`);
        taken.add(href);
        return { href, name, title: p.title, description: p.description, method: p.method, group: g.group, tab: t.tab };
      }),
    }));
    const first = groups[0]?.pages[0];
    if (!first) throw new Error(`docs.json: the ${t.tab} tab has no pages`);
    return { tab: t.tab, href: first.href, groups };
  });
  built = { tabs, pages: tabs.flatMap((t) => t.groups.flatMap((g) => g.pages)) };
  return built;
}

export function pageAt(href: string): SitePage | undefined {
  return site().pages.find((p) => p.href === href);
}

/** The pages before and after, within the page's tab. */
export function neighbours(page: SitePage): { prev?: SitePage; next?: SitePage } {
  const inTab = site().pages.filter((p) => p.tab === page.tab);
  const i = inTab.indexOf(page);
  return { prev: inTab[i - 1], next: inTab[i + 1] };
}

/** Where a page's Markdown copy is: `<path>.md`, and `/index.md` for the home page. */
export const markdownHref = (href: string) => (href === '/' ? '/index.md' : `${href}.md`);

/**
 * docs.json's redirects from this page's own #anchors: a section that moved to a
 * page of its own (`#order-book` on /docs/rest-api goes to /docs/rest-api/order-book).
 */
export function movedAnchors(href: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const r of docsConfig().redirects ?? []) {
    const [path, hash] = r.source.split('#') as [string, string | undefined];
    if (hash && (path || '/') === href) out[hash] = r.destination;
  }
  return out;
}
