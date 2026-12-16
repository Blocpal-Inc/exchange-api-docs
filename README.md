# BlocPalX API documentation

The docs for the [BlocPalX](https://x.blocpal.com) exchange's APIs and streams, published at
**https://blocpal-inc.github.io/exchange-api-docs/**.

Questions or suggestions: open an issue, or ask on [Discord](https://discord.gg/tvcTwPT9Bt).

## Change a page

Everything on the site comes from three places in this repo:

| What | Where |
| --- | --- |
| The pages | `docs/**/*.md` (plain Markdown) and `index.mdx` (the Introduction) |
| The tabs, sidebar groups and order, footer, 404 text and moved links | `docs.json` |
| Logos, icons and the share card | `images/` |

Each endpoint has a page of its own, in a folder per API (`docs/rest-api/`, `docs/wapi-api/`,
`docs/web-socket-streams/`, `docs/user-data-stream/`, `docs/nomics-api/`). A page starts with its title
and a one-line description; an endpoint also gives its HTTP method, shown as a pill in the menu:

```markdown
---
title: New order
description: "Send in a new order. Security type: TRADE."
method: POST
---

## Parameters
```

Put a description in quotes when it has a colon in it. `##` and `###` headings make the page's
"On this page" list and its anchors (`/docs/rest-api/new-order#parameters`). Link to another page by
its address, not its file: `[Error codes](/docs/errors)`.

To add a page, add `docs/<name>.md` and list `docs/<name>` under a group in `docs.json`. When a page
or a heading moves, add the old address to `redirects` in `docs.json` so old links still land on it:

```json
{ "source": "/docs/rest-api#order-book", "destination": "/docs/rest-api/order-book" }
```

## Publishing

Every push to `master` rebuilds the site and publishes it to the `gh-pages` branch
(`.github/workflows/publish.yml`), which GitHub Pages serves. Nothing needs to be built or
deployed by hand. The build stops, and nothing is published, if a page or a redirect points to a
page or heading that doesn't exist.

## Preview on your computer

Needs Node 24.

```bash
cd site
npm install
npm run dev
```

Then open http://localhost:3010/exchange-api-docs/. `npm run build` makes the published files in
`site/out/`.
