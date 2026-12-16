'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Check } from 'lucide-react';

/**
 * A small list that opens under its button (the code panels' language and
 * example answers): arrows move, Enter picks, Esc
 * or a click outside closes.
 */
export function Picker<T extends string>({
  value,
  options,
  onChange,
  label,
  children,
  align = 'right',
  buttonClass = '',
  listClass = '',
}: {
  value: T;
  options: { value: T; label: ReactNode }[];
  onChange: (v: T) => void;
  label: string;
  children: ReactNode;
  align?: 'left' | 'right';
  buttonClass?: string;
  listClass?: string;
}) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    list.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus();
    const away = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };

  return (
    <div ref={wrap} className="relative">
      <button
        ref={button}
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className={buttonClass}
      >
        {children}
      </button>
      {open && (
        <div
          ref={list}
          id={id}
          role="listbox"
          aria-label={label}
          onKeyDown={(e) => {
            const items = [...(list.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? [])];
            const at = items.indexOf(document.activeElement as HTMLElement);
            if (e.key === 'Escape' || e.key === 'Tab') {
              e.preventDefault();
              e.stopPropagation();
              close();
            } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault();
              items[(at + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus();
            }
          }}
          className={`pop absolute top-[calc(100%+6px)] z-30 max-h-[320px] min-w-[150px] overflow-y-auto rounded-xl border border-line bg-bg p-1 shadow-[var(--shadow)] ${
            align === 'right' ? 'right-0 [--origin:top_right]' : 'left-0 [--origin:top_left]'
          } ${listClass}`}
        >
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              role="option"
              aria-selected={o.value === value}
              onClick={() => {
                onChange(o.value);
                close();
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[13px] text-text outline-none hover:bg-line-soft focus-visible:bg-line-soft aria-selected:font-medium aria-selected:text-fg"
            >
              <span className="min-w-0 flex-1">{o.label}</span>
              <Check aria-hidden className={`size-3.5 shrink-0 text-primary ${o.value === value ? '' : 'invisible'}`} strokeWidth={2} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
