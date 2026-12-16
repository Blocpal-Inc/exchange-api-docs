import { createHighlighter, type Highlighter, type ShikiTransformer, type ThemeRegistration } from 'shiki';

/**
 * Code colours, worked out when the site is built: one highlighter for the
 * whole build, two themes in each block (light, dark; globals.css picks one
 * by the page's theme). Light is one ink, as the reference pages draw their
 * code; dark is VS Code's.
 */
const INK: ThemeRegistration = {
  name: 'docs-ink',
  type: 'light',
  colors: { 'editor.foreground': '#0f1b34', 'editor.background': '#ffffff' },
  tokenColors: [],
};

const GRAMMARS = ['bash', 'json', 'javascript', 'java', 'python', 'php', 'go', 'ruby'] as const;
const ALIASES: Record<string, string> = { js: 'javascript', sh: 'bash', shell: 'bash', curl: 'bash' };

let highlighter: Promise<Highlighter> | null = null;
function shiki(): Promise<Highlighter> {
  highlighter ??= createHighlighter({ themes: [INK, 'dark-plus'], langs: [...GRAMMARS] });
  return highlighter;
}

function grammar(lang: string | undefined): string {
  const name = ALIASES[lang ?? ''] ?? lang ?? 'text';
  return (GRAMMARS as readonly string[]).includes(name) ? name : 'text';
}

/**
 * Light code is one ink, so its colour is the block's (globals.css), not
 * every token's: only the dark colour stays on each span, which keeps the
 * pages about a quarter smaller.
 */
const ONE_INK: ShikiTransformer = {
  name: 'docs-one-ink',
  span(node) {
    const style = node.properties.style;
    if (typeof style === 'string') node.properties.style = style.replace(/--shiki-light:[^;]+;?/, '');
  },
};

const OPTIONS = { themes: { light: 'docs-ink', dark: 'dark-plus' }, defaultColor: false as const, transformers: [ONE_INK] };

// A HAST node, as much of it as the walk below reads.
interface HastNode {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
  value?: string;
}

const textOf = (n: HastNode): string => (n.type === 'text' ? (n.value ?? '') : (n.children ?? []).map(textOf).join(''));

/**
 * The MDX pages' fenced code, coloured: each <pre><code class="language-x">
 * becomes Shiki's <pre>, with its text (for the copy button) and language
 * (for the frame's label) as data attributes.
 */
export function rehypeHighlight() {
  return async (tree: HastNode) => {
    const h = await shiki();
    const walk = (node: HastNode) => {
      node.children?.forEach((child, i) => {
        const code = child.tagName === 'pre' ? child.children?.find((c) => c.tagName === 'code') : undefined;
        if (!code) return walk(child);
        const classes = (code.properties?.className as string[] | undefined) ?? [];
        const lang = classes.find((c) => c.startsWith('language-'))?.slice('language-'.length);
        const text = textOf(code).replace(/\n$/, '');
        const root = h.codeToHast(text, { lang: grammar(lang), ...OPTIONS }) as unknown as HastNode;
        const pre = root.children!.find((c) => c.tagName === 'pre')!;
        pre.properties = { ...pre.properties, dataCode: text, dataLang: lang ?? '' };
        node.children![i] = pre;
      });
    };
    walk(tree);
  };
}

/** One piece of code, coloured, as HTML: an endpoint's request and example answers. */
export async function highlight(code: string, lang: string): Promise<string> {
  return (await shiki()).codeToHtml(code, { lang: grammar(lang), ...OPTIONS });
}
