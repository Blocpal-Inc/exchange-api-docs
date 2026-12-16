'use client';

import { useEffect, useRef } from 'react';

/**
 * The sidebar opens scrolled to the page you're on, so a page far down a long
 * tab (Account trades, Sub-account assets) shows where it sits. Only the
 * sidebar scrolls, never the page.
 */
export function KeepCurrentInView() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const box = ref.current?.parentElement;
    const link = box?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!box || !link) return;
    const b = box.getBoundingClientRect();
    const l = link.getBoundingClientRect();
    if (l.top >= b.top && l.bottom <= b.bottom) return;
    box.scrollTop += l.top - b.top - (b.height - l.height) / 2;
  }, []);
  return <span ref={ref} hidden />;
}
