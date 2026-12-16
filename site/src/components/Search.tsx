'use client';

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import { CornerDownLeft, FileText, Hash, Search as SearchIcon } from 'lucide-react';
import type { SearchEntry } from '@/content/search';
import { withBase } from '@/lib/base';
import { MethodPill } from './MethodPill';

/**
 * The search box: Ctrl K / ⌘K or a click opens it, and it searches the
 * index the build wrote (/search-index.json, fetched the first time),
 * page titles first, then headings, then the words under them. It opens
 * and closes without animation: it's a keyboard tool.
 */

const OPEN = 'docs-search';
export const openSearch = () => window.dispatchEvent(new Event(OPEN));

const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const noop = () => () => {};

/** The header's search box (desktop) and icon (phone). */
export function SearchTrigger({ variant }: { variant: 'box' | 'icon' }) {
  const mac = useSyncExternalStore(noop, isMac, () => null);
  if (variant === 'icon') {
    return (
      <button type="button" onClick={openSearch} aria-label="Search" className="press grid size-9 place-items-center rounded-lg text-muted hover:text-fg">
        <SearchIcon aria-hidden className="size-[18px]" strokeWidth={1.75} />
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={openSearch}
      className="flex h-[38px] w-full items-center gap-2 rounded-xl border border-line bg-bg pl-3.5 pr-3 text-left text-sm text-muted shadow-[0_1px_2px_rgb(0_0_0/0.03)] transition-[border-color] duration-150 hover:border-[color-mix(in_srgb,var(--faint)_45%,transparent)]"
    >
      <SearchIcon aria-hidden className="size-4 shrink-0" strokeWidth={1.75} />
      <span className="flex-1">Search...</span>
      {mac !== null && <kbd className="font-sans text-xs font-semibold text-muted">{mac ? '⌘K' : 'Ctrl K'}</kbd>}
    </button>
  );
}

interface Hit {
  href: string;
  title: string;
  where: string;
  method?: string;
  section?: string;
  snippet?: string;
}

function words(q: string): string[] {
  return q.toLowerCase().split(/\s+/).filter(Boolean);
}
const hasAll = (text: string, ws: string[]) => {
  const t = text.toLowerCase();
  return ws.every((w) => t.includes(w));
};

function snippetOf(text: string, ws: string[]): string {
  const t = text.toLowerCase();
  const at = Math.max(0, Math.min(...ws.map((w) => t.indexOf(w)).filter((i) => i >= 0)));
  const start = Math.max(0, at - 40);
  return `${start > 0 ? '…' : ''}${text.slice(start, start + 140).trim()}${start + 140 < text.length ? '…' : ''}`;
}

function search(index: SearchEntry[], q: string): Hit[] {
  const ws = words(q);
  if (!ws.length) return [];
  const scored: { hit: Hit; score: number }[] = [];
  index.forEach((e, order) => {
    const where = `${e.tab} › ${e.group}`;
    const base = { href: e.href, title: e.title, where, method: e.method };
    if (hasAll(e.title, ws)) scored.push({ hit: base, score: 1000 - order });
    else if (hasAll(`${e.title} ${e.group} ${e.text}`, ws)) scored.push({ hit: { ...base, snippet: snippetOf(e.text, ws) }, score: 300 - order });
    for (const s of e.sections) {
      if (hasAll(s.title, ws)) scored.push({ hit: { ...base, href: `${e.href}#${s.id}`, section: s.title }, score: 600 - order });
      else if (hasAll(`${s.title} ${s.text}`, ws)) {
        scored.push({ hit: { ...base, href: `${e.href}#${s.id}`, section: s.title, snippet: snippetOf(s.text, ws) }, score: 200 - order });
      }
    }
  });
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((s) => s.hit);
}

function Mark({ text, ws }: { text: string; ws: string[] }) {
  if (!ws.length) return <>{text}</>;
  const re = new RegExp(`(${ws.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return (
    <>
      {text.split(re).map((part, i) =>
        i % 2 ? (
          <mark key={i} className="bg-transparent font-semibold text-primary">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const router = useRouter();

  const show = useCallback(() => {
    setOpen(true);
    setSel(0);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener(OPEN, show);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(OPEN, show);
    };
  }, [show]);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    input.current?.select();
    if (index || failed) return;
    fetch(withBase('/search-index.json'))
      .then((r) => (r.ok ? (r.json() as Promise<SearchEntry[]>) : Promise.reject(new Error(String(r.status)))))
      .then(setIndex)
      .catch(() => setFailed(true));
  }, [open, index, failed]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const ws = useMemo(() => words(q), [q]);
  const hits = useMemo(() => (index ? search(index, q) : []), [index, q]);

  useEffect(() => {
    list.current?.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [sel]);

  if (!open) return null;

  const go = (hit: Hit | undefined) => {
    if (!hit) return;
    setOpen(false);
    router.push(hit.href);
  };

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Search the docs">
      <div className="absolute inset-0 bg-[var(--scrim)]" onClick={() => setOpen(false)} />
      <div className="absolute left-1/2 top-3 w-[min(634px,calc(100vw-24px))] -translate-x-1/2 overflow-hidden rounded-2xl bg-bg p-1.5 shadow-[var(--shadow)] ring-1 ring-line sm:top-[55px]">
        <label className="flex h-12 items-center gap-2.5 rounded-xl border border-line px-3.5">
          <SearchIcon aria-hidden className="size-4 shrink-0 text-faint" strokeWidth={1.75} />
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setOpen(false);
              else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSel((s) => Math.min(s + 1, hits.length - 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSel((s) => Math.max(s - 1, 0));
              } else if (e.key === 'Enter') go(hits[sel]);
            }}
            placeholder="Search the docs"
            aria-label="Search the docs"
            aria-controls="search-results"
            aria-activedescendant={hits[sel] ? `hit-${sel}` : undefined}
            className="h-full flex-1 bg-transparent text-base text-fg outline-none placeholder:text-faint"
            spellCheck={false}
            autoComplete="off"
          />
          <kbd className="rounded-md border border-line px-1.5 py-0.5 font-sans text-[11px] font-medium text-faint">Esc</kbd>
        </label>
        {q.trim() && (
          <div className="max-h-[min(60vh,520px)] overflow-y-auto px-1 pb-1 pt-1.5">
            {failed ? (
              <p className="px-3 py-6 text-center text-sm text-muted">Search couldn’t load. Reload the page and try again.</p>
            ) : !index ? (
              <p className="px-3 py-6 text-center text-sm text-muted">Loading…</p>
            ) : hits.length === 0 ? (
              <p className="px-3 py-6 text-center text-sm text-muted">No results for “{q.trim()}”</p>
            ) : (
              <ul ref={list} id="search-results" role="listbox" className="space-y-0.5">
                {hits.map((h, i) => (
                  <li key={`${h.href}-${i}`} id={`hit-${i}`} data-i={i} role="option" aria-selected={i === sel}>
                    <button
                      type="button"
                      onMouseMove={() => setSel(i)}
                      onClick={() => go(h)}
                      className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left ${i === sel ? 'bg-primary-wash' : ''}`}
                    >
                      <span className="mt-0.5 grid w-9 shrink-0 place-items-start">
                        {h.section ? (
                          <Hash aria-hidden className="size-4 text-faint" strokeWidth={1.75} />
                        ) : h.method ? (
                          <MethodPill method={h.method} />
                        ) : (
                          <FileText aria-hidden className="size-4 text-faint" strokeWidth={1.75} />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-faint">
                          {h.where}
                          {h.section ? ` › ${h.title}` : ''}
                        </span>
                        <span className={`block text-sm font-medium ${i === sel ? 'text-primary' : 'text-fg'}`}>
                          <Mark text={h.section ?? h.title} ws={ws} />
                        </span>
                        {h.snippet && (
                          <span className="mt-0.5 block text-[13px] leading-5 text-muted">
                            <Mark text={h.snippet} ws={ws} />
                          </span>
                        )}
                      </span>
                      {i === sel && <CornerDownLeft aria-hidden className="mt-1 size-3.5 shrink-0 text-primary" strokeWidth={2} />}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
