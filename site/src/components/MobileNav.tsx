'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronRight, Menu, X } from 'lucide-react';

/**
 * Under 1024px: the bar under the header ("≡ Group › Page") opens the
 * navigation (the tabs and the sidebar) in a drawer from the left. It
 * closes on a link, Esc, or a tap outside.
 */
export function MobileNav({ group, title, children }: { group?: string; title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector<HTMLElement>('[aria-current="page"], a')?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      button.current?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="flex h-14 w-full items-center gap-3 text-left text-sm"
      >
        <Menu aria-hidden className="size-[18px] shrink-0 text-muted" strokeWidth={1.75} />
        <span className="sr-only">Open navigation: </span>
        {group && (
          <>
            <span className="truncate text-muted">{group}</span>
            <ChevronRight aria-hidden className="size-4 shrink-0 text-faint" strokeWidth={1.75} />
          </>
        )}
        <span className="truncate font-semibold text-fg">{title}</span>
      </button>

      <div
        className={`fixed inset-0 z-50 transition-opacity duration-200 ease-out lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 bg-[var(--scrim)]" onClick={() => setOpen(false)} />
        <div
          ref={panel}
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          inert={!open}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('a')) setOpen(false);
          }}
          className={`absolute inset-y-0 left-0 flex w-[min(320px,86vw)] flex-col bg-bg shadow-[var(--shadow)] transition-transform duration-[260ms] ease-drawer motion-reduce:transition-none ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex h-14 shrink-0 items-center justify-end px-3">
            <button type="button" onClick={() => setOpen(false)} aria-label="Close navigation" className="press grid size-9 place-items-center rounded-lg text-muted hover:text-fg">
              <X aria-hidden className="size-[18px]" strokeWidth={1.75} />
            </button>
          </div>
          <div className="scroll-quiet min-h-0 flex-1 overflow-y-auto px-1 pb-10">{children}</div>
        </div>
      </div>
    </>
  );
}
