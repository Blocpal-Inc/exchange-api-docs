import Link from 'next/link';
import { site, type SitePage } from '@/content/site';
import { MethodPill } from './MethodPill';

/** The tab row (Guides, REST API, Wallet API, Streams, Nomics API), the page's own underlined. */
export function Tabs({ current, className = '' }: { current?: string; className?: string }) {
  return (
    <nav aria-label="Sections" className={className}>
      {site().tabs.map((t) => {
        const on = t.tab === current;
        return (
          <Link
            key={t.tab}
            href={t.href}
            prefetch={false}
            aria-current={on ? 'page' : undefined}
            className={`flex h-full items-center border-b text-sm transition-colors duration-150 ${
              on ? 'border-primary font-semibold text-fg' : 'border-transparent text-muted hover:text-fg'
            }`}
          >
            {t.tab}
          </Link>
        );
      })}
    </nav>
  );
}

/**
 * One tab's groups and pages, the page you're on marked. The nav's links
 * (and the tabs') load their page when clicked rather than all at once.
 */
export function SidebarNav({ tab, current }: { tab: string; current?: string }) {
  const groups = site().tabs.find((t) => t.tab === tab)?.groups ?? [];
  return (
    <div className="space-y-[34px]">
      {groups.map((g) => (
        <div key={g.group}>
          <div className="mb-3 px-4 text-sm font-semibold leading-5 text-fg">{g.group}</div>
          <ul className="space-y-px">
            {g.pages.map((p) => (
              <li key={p.href}>
                <SidebarLink page={p} active={p.href === current} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function SidebarLink({ page, active }: { page: SitePage; active: boolean }) {
  return (
    <Link
      href={page.href}
      prefetch={false}
      aria-current={active ? 'page' : undefined}
      className={`flex items-center rounded-xl px-4 py-2 text-sm leading-5 transition-colors duration-150 ${
        active ? 'bg-primary-wash font-semibold text-primary' : 'text-muted hover:text-fg'
      }`}
    >
      {page.method && (
        <span className="w-12 shrink-0">
          <MethodPill method={page.method} active={active} />
        </span>
      )}
      <span className="min-w-0">{page.title}</span>
    </Link>
  );
}
