# BlocPalX API documentation

The docs for the [BlocPalX](https://x.blocpal.com) exchange's APIs and streams, published at
**https://blocpal-inc.github.io/exchange-api-docs/**.

Questions or suggestions: open an issue, or ask on [Discord](https://discord.gg/tvcTwPT9Bt).

## Change a page

Everything on the site comes from three places in this repo:

| What | Where |
| --- | --- |
| The pages | `docs/**/*.md` (plain Markdown) and `index.mdx` (the Introduction) |
| Every REST and Wallet call: its address, parameters and answer | `openapi/exchange-api.yaml` |
| The tabs, sidebar groups and order, footer, 404 text and moved links | `docs.json` |
| Logos, icons and the share card | `images/` |

### The calls come from the exchange's own spec

`openapi/exchange-api.yaml` is the OpenAPI spec the exchange's code generates. To bring the docs up to
date with the exchange, save its newest spec to a file and run, from `site/`:

```
node scripts/take-spec.ts <the spec file>
```

It writes `openapi/exchange-api.yaml` without the calls listed in `openapi.leftOut` in `docs.json`
(and anything only they used). Commit that file and the site rebuilds. Never edit the spec by hand.
The build lists any call in the spec that no page shows yet: give it a page, or add it to `leftOut`.

### Endpoint pages

Each call has a page of its own, in a folder per API (`docs/rest-api/`, `docs/wallet/`,
`docs/wapi-api/` for the older `/wapi/` calls). A page names its call and its security type; the
address, parameters, answer fields and code samples come from the spec:

```markdown
---
title: New order
description: Send in a new order.
openapi: POST /api/v3/order
security: TRADE
---

**Weight:**
1

## Parameters

Name | Description
------------ | ------------
newClientOrderId | A unique id among open orders. Automatically generated if not sent.

Any notes on the parameters.

## Response

(an example answer in a code block)
```

`security` is `NONE` (leave it out), `MARKET_DATA`, `USER_STREAM`, `TRADE` or `USER_DATA`; signed
types add `timestamp`, `recvWindow` and `signature` themselves. The `## Parameters` table only gives
words to parameters the spec has no description for. Code blocks under `## Response` are the
example answers (`## Response RESULT` names one); anything else on the page is shown as written.

### Other pages

The streams and Nomics pages (`docs/web-socket-streams/`, `docs/user-data-stream/`,
`docs/nomics-api/`) aren't in the spec and are plain Markdown; an endpoint there gives its HTTP
method, shown as a pill in the menu, with `method: GET`.

Put a description in quotes when it has a colon in it. `##` and `###` headings make the page's
"On this page" list and its anchors (`/docs/rest-api/new-order#parameters`). Link to another page by
its address, not its file: `[Error codes](/docs/errors)`.

To add a page, add `docs/<name>.md` and list `docs/<name>` under a group in `docs.json`. When a page
or a heading moves, add the old address to `redirects` in `docs.json` so old links still land on it
(a whole page that's gone gets a forwarding page of its own):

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
