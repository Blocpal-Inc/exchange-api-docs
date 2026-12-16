/**
 * The appearance: light, dark or the system's. A visitor's pick is kept in
 * localStorage `bpx-docs-theme`; without one, docs.json's appearance.default.
 * The script in <head> applies it before the first paint
 * (components/theme.tsx changes it).
 */
export type ThemeChoice = 'system' | 'light' | 'dark';

export const THEME_KEY = 'bpx-docs-theme';

/** A stored value, when it is one of the choices. */
export function themeChoice(value: string | null): ThemeChoice | null {
  return value === 'system' || value === 'light' || value === 'dark' ? value : null;
}

/** The <head> script: the visitor's pick, else `fallback`. */
export function themeBoot(fallback: ThemeChoice): string {
  return `(function(){var c='${fallback}';try{var s=localStorage.getItem('${THEME_KEY}');if(s==='system'||s==='light'||s==='dark')c=s}catch(e){}document.documentElement.classList.toggle('dark',c==='dark'||(c==='system'&&matchMedia('(prefers-color-scheme: dark)').matches))})()`;
}
