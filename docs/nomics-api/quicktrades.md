---
title: QuickTrades
description: The /quicktrades endpoint returns executed QuickTrades historically.
method: GET
---

```
GET /quicktrades
```

## Parameters

- `since` A UNIX style epoch in the form of the number of milliseconds since Jan 1 1970.

## Response

JSON array of trade object for the given market after (and not including) the trade ID provided, with the following properties:

- `id` A string ID for the trade that is unique within the scope of the market
- `timestamp` Unix style epoch in milliseconds
- `pair` The source and destination currency, separated by "=>". Eg: "XMR=>BTC"
- `price` The price for one unit of the base currency expressed in the quote currency as a string that is parseable to a positive number.
- `sourceAmount` The amount of the base currency that was traded as a string that is parseable to a positive number.

Example:

```json
[
  {
    "id": "123456789",
    "timestamp": "123456789",
    "pair": "XMR=>BTC",
    "price": "123.45678",
    "sourceAmount": "48.75"
  }
]
```

Notes:

- QuickTrades are by nature any currency to any currency, thus cannot be reduced to standard pairings.
- Returning an empty array signifies there are no newer trades than the given `since` timestamp.
