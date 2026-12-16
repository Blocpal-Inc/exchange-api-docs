'use client';

import { useEffect, useRef, useState } from 'react';
import { Aperture, ArrowUpRight, Asterisk, Check, ChevronDown, Copy, FileText, type LucideIcon } from 'lucide-react';
import { copyText } from '@/lib/copy';

/**
 * "Copy page" and its menu: the page as Markdown (<path>.md, which the
 * build wrote), to copy, to open, or to hand to ChatGPT or Claude by its
 * address. The Markdown is fetched when the pointer or focus reaches the
 * button, so the copy itself happens inside the click.
 */
export function CopyPage({ markdown }: { markdown: string }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const text = useRef<Promise<string | null> | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const load = () => {
    text.current ??= fetch(markdown)
      .then((r) => (r.ok ? r.text() : null))
      .catch(() => null);
    return text.current;
  };

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const copy = async () => {
    setOpen(false);
    const md = await load();
    if (!md) {
      text.current = null;
      return;
    }
    if (!(await copyText(md))) return;
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  };

  const ask = (base: string) => {
    const url = `${window.location.origin}${markdown}`;
    return `${base}${encodeURIComponent(`Read from ${url} so I can ask questions about it.`)}`;
  };

  return (
    <div ref={wrap} className="relative inline-flex" onPointerEnter={load} onFocus={load}>
      <div className="inline-flex h-[34px] items-stretch overflow-hidden rounded-xl border border-line bg-bg text-sm text-fg">
        <button type="button" onClick={copy} className="press flex items-center gap-2 pl-3 pr-3 font-medium hover:bg-line-soft">
          {copied ? <Check aria-hidden className="size-4 text-primary" strokeWidth={2} /> : <Copy aria-hidden className="size-4 text-muted" strokeWidth={1.75} />}
          <span>{copied ? 'Copied' : 'Copy page'}</span>
        </button>
        <button
          type="button"
          aria-label="More ways to use this page"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="grid w-8 place-items-center border-l border-line text-muted hover:bg-line-soft hover:text-fg"
        >
          <ChevronDown aria-hidden className={`size-4 transition-transform duration-200 ease-out ${open ? 'rotate-180' : ''}`} strokeWidth={1.75} />
        </button>
      </div>
      {open && (
        <div
          role="menu"
          className="pop absolute right-0 top-[calc(100%+6px)] z-20 w-[276px] rounded-2xl border border-line bg-bg p-1 shadow-[var(--shadow)] [--origin:top_right] max-sm:left-0 max-sm:right-auto max-sm:[--origin:top_left]"
        >
          <Item icon={Copy} title="Copy page" note="Copy page as Markdown for LLMs" onClick={copy} />
          <Item icon={FileText} title="View as Markdown" note="View this page as plain text" href={markdown} out />
          <Item icon={Aperture} title="Open in ChatGPT" note="Ask questions about this page" href={() => ask('https://chatgpt.com/?hints=search&q=')} out />
          <Item icon={Asterisk} title="Open in Claude" note="Ask questions about this page" href={() => ask('https://claude.ai/new?q=')} out />
        </div>
      )}
    </div>
  );
}

function Item({
  icon: Icon,
  title,
  note,
  href,
  out,
  onClick,
}: {
  icon: LucideIcon;
  title: string;
  note: string;
  href?: string | (() => string);
  out?: boolean;
  onClick?: () => void;
}) {
  const body = (
    <>
      <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-line text-muted">
        <Icon aria-hidden className="size-4" strokeWidth={1.75} />
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-1 text-sm font-medium text-fg">
          {title}
          {out && <ArrowUpRight aria-hidden className="size-3.5 text-muted" strokeWidth={2} />}
        </span>
        <span className="block text-xs text-muted">{note}</span>
      </span>
    </>
  );
  const cls = 'flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left hover:bg-line-soft focus-visible:bg-line-soft';
  if (href === undefined) {
    return (
      <button type="button" role="menuitem" onClick={onClick} className={cls}>
        {body}
      </button>
    );
  }
  return (
    <a
      role="menuitem"
      href={typeof href === 'string' ? href : '#'}
      target="_blank"
      rel="noopener"
      onClick={(e) => {
        if (typeof href === 'function') {
          e.preventDefault();
          window.open(href(), '_blank', 'noopener');
        }
      }}
      className={cls}
    >
      {body}
    </a>
  );
}
