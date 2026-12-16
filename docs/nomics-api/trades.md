---
title: Trades
description: Required (Preferred). The /trades endpoint returns executed trades historically for a given market (provided via parameters).
method: GET
---

```
GET /trades
```

The `/trades` endpoint returns executed trades historically for a given market (provided via parameters). It allows Nomics to ingest all trades from your exchange for all time.

## Parameters

- `market` **Required** A market ID from the `/markets` endpoint
- `since` A trade ID from a previous `/trades` response. If none is provided, the oldest trades should be returned

## Response

JSON array of trade object for the given market after (and not including) the trade ID provided, with the following properties:

- `id` **Required** A string ID for the trade that is unique within the scope of the market
- `timestamp` **Required** Timestamp of the trade in RFC3339
- `price` **Required** The price for one unit of the base currency expressed in the quote currency as a string that is parseable to a positive number.
- `amount` **Required** The amount of the base currency that was traded as a string that is parseable to a positive number.
- `order` The ID of the order that was executed to produce this trade
- `type` The type of order that resulted in the trade: [`market`, `limit`]
- `side` The direction of the trade [`buy`, `sell`]
- `raw` The raw data of the trade as represented by the exchange. This can be any JSON encodable data.

Example:

```json
[
  {
    "id": "123456789",
    "timestamp": "2006-01-02T15:04:05.999Z",
    "price": "123.45678",
    "amount": "48.75",
    "order": "8afe76fabe8befa",
    "type": "market",
    "side": "buy",
    "raw": [123456789, 1136214245, 123.45678, 48.75, "8afe76fabe8befa", "m"]
  }
]
```

Notes:

- The number of trades returned is up to the exchange's implementation.
- Returning an empty array signifies there are no newer trades than the given `since` ID.
