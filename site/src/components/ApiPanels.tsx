'use client';

import { useState, useSyncExternalStore } from 'react';
import { ChevronDown, ChevronsUpDown, SquareTerminal } from 'lucide-react';
import { LANGUAGES, type LanguageId } from '@/content/snippets';
import { CopyButton } from './CopyButton';
import { Picker } from './Picker';

/**
 * The code panels beside an endpoint: the request in the reader's language
 * (kept for every page in this browser) and the example answers. Code comes
 * coloured from the build.
 */

export interface CodeText {
  code: string;
  html: string;
}

const LANG_KEY = 'docs-lang';
const LANG_EVENT = 'docs-lang';

function readLang(): LanguageId {
  try {
    const v = localStorage.getItem(LANG_KEY);
    return LANGUAGES.some((l) => l.id === v) ? (v as LanguageId) : 'curl';
  } catch {
    return 'curl';
  }
}

function subscribeLang(onChange: () => void) {
  window.addEventListener(LANG_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(LANG_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

function useLanguage(): [LanguageId, (l: LanguageId) => void] {
  const lang = useSyncExternalStore(subscribeLang, readLang, () => 'curl' as const);
  const set = (l: LanguageId) => {
    try {
      localStorage.setItem(LANG_KEY, l);
    } catch {
      /* private mode: not kept */
    }
    window.dispatchEvent(new Event(LANG_EVENT));
  };
  return [lang, set];
}

function Code({ text }: { text: CodeText }) {
  return (
    <div className="scroll-quiet mx-0.5 mb-0.5 min-h-0 flex-1 overflow-auto rounded-[14px] bg-code px-4 py-3">
      <div className="code w-max min-w-full [&_pre]:m-0" dangerouslySetInnerHTML={{ __html: text.html }} />
    </div>
  );
}

const frame = 'flex min-h-0 flex-col overflow-hidden rounded-2xl border border-panel-line bg-panel';
const tool = 'press flex h-7 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-muted transition-colors duration-150 hover:text-fg';

export function RequestPanel({ title, code, className = '' }: { title: string; code: Record<LanguageId, CodeText>; className?: string }) {
  const [lang, setLang] = useLanguage();
  const label = LANGUAGES.find((l) => l.id === lang)!.label;
  return (
    <div className={`${frame} ${className}`}>
      <div className="flex h-10 shrink-0 items-center gap-2 pl-3.5 pr-2">
        <div className="min-w-0 flex-1 truncate text-[13px] font-medium text-fg">{title}</div>
        <Picker value={lang} label="Language" options={LANGUAGES.map((l) => ({ value: l.id, label: l.label }))} onChange={setLang} buttonClass={tool}>
          <SquareTerminal aria-hidden className="size-3.5" strokeWidth={1.75} />
          {label}
          <ChevronsUpDown aria-hidden className="size-3.5" strokeWidth={1.75} />
        </Picker>
        <CopyButton text={code[lang].code} label="Copy the request" />
      </div>
      <Code text={code[lang]} />
    </div>
  );
}

/** The example answers, one at a time when there are several (an order's ACK, RESULT and FULL). */
export function ResponsePanel({ examples, className = '' }: { examples: ({ name: string } & CodeText)[]; className?: string }) {
  const [at, setAt] = useState(0);
  const ex = examples[Math.min(at, examples.length - 1)];
  if (!ex) return null;
  return (
    <div className={`${frame} ${className}`}>
      <div className="flex h-10 shrink-0 items-center gap-2 pl-3.5 pr-2">
        <div className="min-w-0 flex-1 truncate text-[13px] font-medium text-fg">
          Response <span className="font-mono text-xs font-normal text-muted">200</span>
        </div>
        {examples.length > 1 && (
          <Picker value={String(at)} label="Example" options={examples.map((e, i) => ({ value: String(i), label: e.name }))} onChange={(v) => setAt(Number(v))} buttonClass={tool}>
            {ex.name}
            <ChevronDown aria-hidden className="size-3.5" strokeWidth={1.75} />
          </Picker>
        )}
        <CopyButton text={ex.code} label="Copy the response" />
      </div>
      <Code text={ex} />
    </div>
  );
}
