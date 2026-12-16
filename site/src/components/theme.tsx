'use client';

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { THEME_KEY, themeChoice, type ThemeChoice } from '@/lib/theme-boot';

/**
 * Light, dark, or the system's: one choice, kept in this browser
 * (localStorage `docs-theme`), shared by the header's button and the
 * footer's switch; `fallback` (docs.json's appearance.default) until the
 * visitor picks. lib/theme-boot sets it before the first paint.
 */
type Choice = ThemeChoice;
const KEY = THEME_KEY;
const EVENT = 'docs-theme';

function read(fallback: Choice): Choice {
  try {
    return themeChoice(localStorage.getItem(KEY)) ?? fallback;
  } catch {
    return fallback;
  }
}

function apply(choice: Choice) {
  const dark = choice === 'dark' || (choice === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
}

function choose(choice: Choice) {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    /* private mode: this page only */
  }
  apply(choice);
  window.dispatchEvent(new Event(EVENT));
}

function useChoice(fallback: Choice): Choice {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = matchMedia('(prefers-color-scheme: dark)');
      const follow = () => {
        if (read(fallback) === 'system') apply('system');
      };
      media.addEventListener('change', follow);
      window.addEventListener(EVENT, onChange);
      window.addEventListener('storage', onChange);
      return () => {
        media.removeEventListener('change', follow);
        window.removeEventListener(EVENT, onChange);
        window.removeEventListener('storage', onChange);
      };
    },
    [fallback],
  );
  return useSyncExternalStore(subscribe, () => read(fallback), () => fallback);
}

const ICON = { system: Monitor, light: Sun, dark: Moon } as const;
const NEXT: Record<Choice, Choice> = { system: 'light', light: 'dark', dark: 'system' };
const NAME: Record<Choice, string> = { system: 'System', light: 'Light', dark: 'Dark' };

/** The header's button: system → light → dark. */
export function ThemeButton({ fallback }: { fallback: Choice }) {
  const choice = useChoice(fallback);
  // the icon waits for the browser's choice, so the server's guess never flashes
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const Icon = ICON[ready ? choice : fallback];
  return (
    <button
      type="button"
      onClick={() => choose(NEXT[choice])}
      aria-label={`Appearance: ${NAME[choice]}. Switch to ${NAME[NEXT[choice]]}`}
      title={`Appearance: ${NAME[choice]}`}
      className="press grid size-8 place-items-center rounded-lg text-muted transition-colors duration-150 hover:text-fg"
    >
      <Icon aria-hidden className="size-4" strokeWidth={1.75} />
    </button>
  );
}

/** The footer's three-way switch. */
export function ThemeSwitch({ fallback }: { fallback: Choice }) {
  const choice = useChoice(fallback);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <div role="radiogroup" aria-label="Appearance" className="flex items-center gap-1">
      {(['system', 'light', 'dark'] as const).map((c) => {
        const Icon = ICON[c];
        const on = ready && choice === c;
        return (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={NAME[c]}
            title={NAME[c]}
            onClick={() => choose(c)}
            className={`press grid size-7 place-items-center rounded-md transition-colors duration-150 ${on ? 'bg-wash text-fg' : 'text-faint hover:text-fg'}`}
          >
            <Icon aria-hidden className="size-4" strokeWidth={1.75} />
          </button>
        );
      })}
    </div>
  );
}
