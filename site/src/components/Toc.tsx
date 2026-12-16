'use client';

import { useEffect, useState } from 'react';
import { AlignLeft } from 'lucide-react';
import type { Heading } from '@/content/source';

/** "On this page": the page's headings, the one being read in the primary colour. */
export function Toc({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState(headings[0]?.id);

  useEffect(() => {
    const els = headings.map((h) => document.getElementById(h.id)).filter((e): e is HTMLElement => e !== null);
    // the last heading whose top has passed the line under the header
    const pick = () => {
      let current = els[0]?.id;
      for (const el of els) if (el.getBoundingClientRect().top <= 140) current = el.id;
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(bottom ? els[els.length - 1]?.id : current);
    };
    const io = new IntersectionObserver(pick, { rootMargin: '-120px 0px 0px 0px', threshold: [0, 1] });
    els.forEach((el) => io.observe(el));
    window.addEventListener('scrollend', pick);
    pick();
    return () => {
      io.disconnect();
      window.removeEventListener('scrollend', pick);
    };
  }, [headings]);

  if (!headings.length) return null;
  return (
    <nav aria-label="On this page" className="text-sm">
      <div className="flex items-center gap-2 font-medium text-fg">
        <AlignLeft aria-hidden className="size-4" strokeWidth={1.75} />
        On this page
      </div>
      <ul className="mt-0.5">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              onClick={() => setActive(h.id)}
              className={`block py-1.5 leading-5 transition-colors duration-150 ${h.depth === 3 ? 'pl-3' : ''} ${
                active === h.id ? 'font-semibold text-primary' : 'text-muted hover:text-fg'
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
