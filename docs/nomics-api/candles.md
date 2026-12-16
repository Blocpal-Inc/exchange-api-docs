---
title: Candles
description: Discouraged. The /candles endpoint returns open, high, low, close, and volume data for a given market in 24 hour, 1 hour, and 1 minute periods.
method: GET
---

```
GET /candles
```

**If you implement `/trades` you do not need to implement `/candles`.**

The `/candles` endpoint returns open, high, low, close, and volume data for a given market in 24 hour, 1 hour, and 1 minute periods. It allows Nomics to get at least a 24 hour picture of a market, as well as a high level historical view when available. Implementing this endpoint **requires `1d`, `1h`, and `1m` candle intervals**.

**We highly recommend implementing the `/trades` endpoint instead of the `/candles` endpoint.** The `/candles` endpoint should be used as a last resort if implementing `/trades` is not possible.

## Parameters

- `market` **Required** A market ID from the `/markets` endpoint.
- `interval` **Required** The interval of the OHLCV candles. Valid values are `1d`, `1h`, and `1m`.

## Response

JSON array of OHLCV Candles for the given market and interval. If daily candles are available, as many as possible should be returned (preferably to inception). Otherwise, candles should be returned fixed 24 hour, 1 hour, or 1 minute intervals. Timestamps should be aligned to candle size. IE: Midnight UTC (`2018-01-01T:00:00:00.000Z`) for `1d`, to the hour (`2018-01-01T03:00:00.000Z`) for `1h`, and to the minute (`2018-01-01T03:03:00.000Z`) for `1m`. Candles should be sorted by timestamp ascending. Candles have the following properties:

- `timestamp` **Required** timestamp of the start of the candle in RFC3339 aligned to candle size in UTC
- `close` **Required** close price of the asset in the quote currency as a string parseable to a positive number
- `open` **Required** open price of the asset in the quote currency as a string parseable to a positive number
- `high` **Required** highest price of the asset in the quote currency as a string parseable to a positive number
- `low` **Required** lowest price of the asset in the quote currency as a string parseable to a positive number
- `volume` **Required** volume of the asset in the base currency as a string parseable to a positive number

Candles are expected to include a minimum number of records for a given interval and to include the "last candle" within the given timeframe:

- `1d`: 7 candles with last candle occuring within a rolling 48 hours
- `1h`: 24 candles with last candle occuring within a rolling 2 hours
- `1m`: 60 candles with last candle occurring within a rolling 10 minutes
