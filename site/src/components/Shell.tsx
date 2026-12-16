import type { ReactNode } from 'react';
import Link from 'next/link';
import { docsConfig } from '@/content/source';
import { movedAnchors, site } from '@/content/site';
import { withBase } from '@/lib/base';
import { KeepCurrentInView } from './KeepCurrentInView';
import { MobileNav } from './MobileNav';
import { MovedAnchors } from './MovedAnchors';
import { SidebarNav, Tabs } from './nav';
import { SearchDialog, SearchTrigger } from './Search';
import { ThemeButton, ThemeSwitch } from './theme';

function Logo() {
  const { logo, name } = docsConfig();
  return (
    <a href={logo.href} className="inline-flex shrink-0 items-center">
      <img src={withBase(logo.light)} alt={name} width={104} height={28} className="h-7 w-auto dark:hidden" />
      <img src={withBase(logo.dark)} alt={name} width={104} height={28} className="hidden h-7 w-auto dark:block" />
    </a>
  );
}

/**
 * Every page's frame: the header (logo, search, appearance, the tabs), the
 * sidebar of the page's tab (a drawer on phones), the page, the footer.
 */
export function Shell({ tab, current, group, title, children }: { tab: string; current?: string; group?: string; title: string; children: ReactNode }) {
  const tabs = site().tabs;
  const look = docsConfig().appearance.default;
  const moves = current ? movedAnchors(current) : {};
  return (
    <>
      {Object.keys(moves).length > 0 && <MovedAnchors moves={moves} />}
      <header className="sticky top-0 z-30 border-b border-line bg-bg">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-12">
          <div className="flex h-16 items-center gap-6 border-b border-line-soft">
            <div className="flex flex-1 items-center">
              <Logo />
            </div>
            <div className="hidden w-full max-w-[434px] lg:block">
              <SearchTrigger variant="box" />
            </div>
            <div className="flex flex-1 items-center justify-end gap-1">
              <div className="lg:hidden">
                <SearchTrigger variant="icon" />
              </div>
              <div className="hidden lg:block">
                <ThemeButton fallback={look} />
              </div>
            </div>
          </div>
          <Tabs current={tab} className="relative -mb-px hidden h-12 gap-6 lg:flex" />
          <div className="lg:hidden">
            <MobileNav group={group} title={title}>
              <div className="mb-6 space-y-px">
                {tabs.map((t) => (
                  <Link
                    key={t.tab}
                    href={t.href}
                    prefetch={false}
                    aria-current={t.tab === tab ? 'true' : undefined}
                    className={`block rounded-xl px-4 py-2 text-sm ${t.tab === tab ? 'font-semibold text-fg' : 'text-muted hover:text-fg'}`}
                  >
                    {t.tab}
                  </Link>
                ))}
              </div>
              <SidebarNav tab={tab} current={current} />
              <div className="mt-8 px-4">
                <ThemeSwitch fallback={look} />
              </div>
            </MobileNav>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px] px-5 lg:px-12">
        <aside className="sticky top-[113px] -ml-4 hidden h-[calc(100dvh-113px)] w-64 shrink-0 overflow-y-auto overscroll-contain pb-10 pt-[33px] [scrollbar-width:none] lg:block">
          <SidebarNav tab={tab} current={current} />
          <KeepCurrentInView />
        </aside>
        <main className="min-w-0 flex-1 pb-24 pt-[42px] lg:-mr-4 lg:pl-[75px] lg:pt-[41px]">{children}</main>
      </div>

      <Footer />
      <SearchDialog />
    </>
  );
}

function Footer() {
  const { footer, appearance } = docsConfig();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[920px] px-5">
        <div className="grid gap-10 pb-12 pt-16 md:grid-cols-[323fr_379fr_218fr] md:gap-0 md:pt-28">
          <div>
            <Logo />
          </div>
          {footer.links.map((col) => (
            <div key={col.header}>
              <div className="text-sm font-semibold text-fg">{col.header}</div>
              <ul className="mt-5 space-y-4 text-sm leading-5">
                {col.items.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-sm text-muted transition-colors duration-150 hover:text-fg">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-end border-t border-line py-12">
          <ThemeSwitch fallback={appearance.default} />
        </div>
      </div>
    </footer>
  );
}
