import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './fonts.css';
import './globals.css';
import { docsConfig } from '@/content/source';
import { withBase } from '@/lib/base';
import { themeBoot } from '@/lib/theme-boot';

const cfg = docsConfig();
// the link preview's picture (docs.json's social), described for screen readers
const SHARE_ALT = 'The New order page of the BlocPalX API docs, beside the words Build on the BlocPalX API.';

export const metadata: Metadata = {
  title: { default: cfg.name, template: `%s - ${cfg.name}` },
  description: cfg.description,
  icons: {
    icon: [
      { url: withBase(cfg.favicon), type: 'image/svg+xml' },
      { url: withBase('/images/favicon.ico'), sizes: 'any' },
    ],
    apple: withBase('/images/apple-touch-icon.png'),
  },
  openGraph: {
    siteName: cfg.name,
    type: 'website',
    images: [{ url: `${cfg.url}${cfg.social}`, width: 1200, height: 630, alt: SHARE_ALT }],
  },
  twitter: { card: 'summary_large_image', images: [{ url: `${cfg.url}${cfg.social}`, alt: SHARE_ALT }] },
};

// the browser bar matches the page a first visit gets (docs.json's appearance.default)
const look = cfg.appearance.default;
export const viewport: Viewport = {
  themeColor:
    look === 'system'
      ? [
          { media: '(prefers-color-scheme: light)', color: cfg.background.color.light },
          { media: '(prefers-color-scheme: dark)', color: cfg.background.color.dark },
        ]
      : cfg.background.color[look],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot(look) }} />
      </head>
      <body className="min-h-dvh bg-bg">{children}</body>
    </html>
  );
}
