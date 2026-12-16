'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyText } from '@/lib/copy';

/**
 * The copy icon on every code block and panel: copies `text` (or what
 * `get` returns) and shows a tick for a moment once it's there. Nothing
 * changes if the browser refused the copy.
 */
export function CopyButton({ text, label = 'Copy', className = '' }: { text: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <button
      type="button"
      aria-label={done ? 'Copied' : label}
      title={done ? 'Copied' : label}
      onClick={async () => {
        if (!(await copyText(text))) return;
        setDone(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setDone(false), 1400);
      }}
      className={`press grid size-7 place-items-center rounded-md text-faint transition-colors duration-150 hover:text-fg ${className}`}
    >
      <span className="relative size-4">
        <Copy
          aria-hidden
          strokeWidth={1.75}
          className={`absolute inset-0 size-4 transition-[opacity,transform] duration-200 ease-out ${done ? 'scale-75 opacity-0' : 'opacity-100'}`}
        />
        <Check
          aria-hidden
          strokeWidth={2}
          className={`absolute inset-0 size-4 text-primary transition-[opacity,transform] duration-200 ease-out ${done ? 'opacity-100' : 'scale-75 opacity-0'}`}
        />
      </span>
    </button>
  );
}
