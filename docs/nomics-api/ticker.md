---
title: Ticker
description: Discouraged. The /ticker endpoint returns last prices (close) and 24h volume data for a given market.
method: GET
---

```
GET /ticker
```

**If you implement `/trades` you do not need to implement `/ticker`.**

The `/ticker` endpoint returns last prices (close) and 24h volume data for a given market. It allows Nomics to get a current snapshot of a given market. Implementing this endpoint requires the attributes above in addition to a market symbol and timestamp. Optional attributes include open, high, low, bid, and ask prices.

**We highly recommend implementing the `/trades` endpoint instead of the `/ticker` endpoint.** The `/ticker` endpoint should be used as a last resort if implementing `/trades` is not possible.

## Parameters

- `market` **Required** A market ID from the `/markets` endpoint.

## Response

JSON object of the current ticker values for the given market. Tickers have the following properties:

- `close` **Required** the current price of the asset in the quote currency as a string parseable to a positive number
- `volume` **Required** volume of the asset in the base currency as a string parseable to a positive number
- `timestamp` **Required** timestamp of the current ticker values in RFC3339 in UTC
- `raw` **Required** the raw ticker values as a JSON object
- `high` **Optional** highest price of the asset in the quote currency as a string parseable to a positive number
- `low` **Optional** lowest price of the asset in the quote currency as a string parseable to a positive number
- `ask` **Optional** open price of the asset in the quote currency as a string parseable to a positive number
- `bid` **Optional** open price of the asset in the quote currency as a string parseable to a positive number

Tickers are expected to include the most current data for a given market.
