'use client';

import { useEffect } from 'react';
import { withBase } from '@/lib/base';

/**
 * An old link to a section that now has a page of its own
 * (/docs/rest-api#order-book) goes on to that page, from docs.json's redirects.
 */
export function MovedAnchors({ moves }: { moves: Record<string, string> }) {
  useEffect(() => {
    const go = () => {
      const to = moves[decodeURIComponent(window.location.hash.slice(1))];
      if (!to) return;
      const [path, hash] = to.split('#') as [string, string | undefined];
      window.location.replace(`${withBase(path === '/' ? '/' : `${path}/`)}${hash ? `#${hash}` : ''}`);
    };
    go();
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, [moves]);
  return null;
}
