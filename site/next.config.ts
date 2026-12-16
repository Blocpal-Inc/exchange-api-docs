import type { NextConfig } from 'next';

/**
 * The docs as plain static files in out/ (no server), every page made from
 * the repo's docs.json, index.mdx and docs/*.md when the site is built. A
 * page is <path>/index.html.
 *
 * GitHub Pages serves the site under /exchange-api-docs, so every address
 * starts there, in `next dev` too; NEXT_PUBLIC_BASE_PATH hands it to the
 * pages for the files they fetch or show themselves (lib/base).
 */
const BASE_PATH = '/exchange-api-docs';

const config: NextConfig = {
  output: 'export',
  basePath: BASE_PATH,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  env: { NEXT_PUBLIC_BASE_PATH: BASE_PATH },
};

export default config;
