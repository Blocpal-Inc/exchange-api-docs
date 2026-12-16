/**
 * The address the site lives under (/exchange-api-docs, next.config.ts).
 * Next adds it to its own links and router pushes; a page adds it with
 * withBase() to what it fetches or shows itself: the search index, a
 * page's Markdown, the logos and icons.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const withBase = (href: string) => `${BASE_PATH}${href}`;
