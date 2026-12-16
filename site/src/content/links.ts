import { endpointAnchors } from './endpoint.ts';
import { docPage, docsConfig, headingsOf } from './source.ts';
import { site } from './site.ts';

/**
 * Every link between pages points at a page the site has (/docs/<page>,
 * not a file like ./errors.md), and an anchor at a heading on that page;
 * the build stops on one that doesn't, so a broken link never goes live.
 */
export function deadLinks(): string[] {
  const pages = site().pages;
  const anchors = new Map(pages.map((p) => [p.href, new Set(docPage(p.name).openapi ? endpointAnchors(p) : headingsOf(docPage(p.name).body).map((h) => h.id))]));
  const check = (from: string, target: string): string | null => {
    const [path, hash] = target.split('#') as [string, string | undefined];
    const href = path.length > 1 ? path.replace(/\/$/, '') : path || from;
    const ids = anchors.get(href);
    if (!ids) return `${target} isn't a page`;
    if (hash && !ids.has(hash)) return `${target} has no heading #${hash}`;
    return null;
  };

  const problems: string[] = [];
  for (const p of pages) {
    const page = docPage(p.name);
    const body = page.body.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
    const targets = [...body.matchAll(/\]\(([^)\s]+)\)/g), ...body.matchAll(/href="([^"]+)"/g)].map((m) => m[1]!);
    for (const t of targets) {
      if (/^[a-z][a-z0-9+.-]*:/i.test(t)) continue;
      const problem =
        t.startsWith('/') || t.startsWith('#')
          ? check(p.href, t.startsWith('#') ? `${p.href}${t}` : t)
          : `${t} is a file, not a page: link to /docs/<page> instead`;
      if (problem) problems.push(`${page.file} → ${problem}`);
    }
  }
  for (const r of docsConfig().redirects ?? []) {
    const problem = check(r.source.split('#')[0] || '/', r.destination);
    if (problem) problems.push(`docs.json redirects → ${problem}`);
  }
  for (const m of docsConfig().errors['404'].description.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (m[1]!.startsWith('/')) {
      const problem = check('the 404 page', m[1]!);
      if (problem) problems.push(`docs.json → ${problem}`);
    }
  }
  return problems;
}
