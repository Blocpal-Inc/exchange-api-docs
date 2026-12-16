import type { Config } from 'tailwindcss';

/**
 * The docs' colours are BlocPalX's, set once as CSS variables in
 * globals.css (light, and dark under `.dark`); the type is the exchange's
 * own Chakra Petch (titles), Inter and JetBrains Mono (app/fonts.css).
 */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        fg: 'var(--fg)',
        text: 'var(--text)',
        muted: 'var(--muted)',
        faint: 'var(--faint)',
        line: 'var(--line)',
        'line-soft': 'var(--line-soft)',
        wash: 'var(--wash)',
        primary: 'var(--primary)',
        'primary-wash': 'var(--primary-wash)',
        panel: 'var(--panel)',
        'panel-line': 'var(--panel-line)',
        code: 'var(--code)',
        'get-wash': 'var(--get-wash)',
        'get-ink': 'var(--get-ink)',
        'post-wash': 'var(--post-wash)',
        'post-ink': 'var(--post-ink)',
        'put-wash': 'var(--put-wash)',
        'put-ink': 'var(--put-ink)',
        'del-wash': 'var(--del-wash)',
        'del-ink': 'var(--del-ink)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'ui-sans-serif', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.23, 1, 0.32, 1)',
        drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;
