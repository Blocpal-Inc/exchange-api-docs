---
title: Markets
description: Required. The /markets endpoint returns a list of all available markets on your exchange and is used to query other endpoints on your API.
method: GET
---

```
GET /markets
```

## Parameters

None

## Response

JSON array of objects (one for each market) containing the following properties:

- `id`: **Required** The exchange's ID of the market
- `base`: **Required** The base currency of the market
- `quote`: **Required** The quote currency of the market
- `type`: **Required** The type of the market. Valid values are `spot`, `future`, `option`, and `index`. If the market is a derivative but not an option or future, use `derivative`.
- `active`: **Required** Boolean representing if the market is currently active

Example:

```json
[
  {
    "id": "BTC-USD",
    "base": "BTC",
    "quote": "USD",
    "type": "spot",
    "active": true
  },
  {
    "id": "ETH-USDT",
    "base": "ETH",
    "quote": "USDT",
    "type": "future",
    "active": false
  }
]
```
