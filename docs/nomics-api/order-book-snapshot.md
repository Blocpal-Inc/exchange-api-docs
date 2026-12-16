---
title: Order book snapshot
description: Required. The /orders/snapshot endpoint returns the current order book for a given market.
method: GET
---

```
GET /orders/snapshot
```

**If you implement `/orders` you do not need to implement `/orders/snapshot`.**

The `/orders/snapshot` endpoint returns the current order book for a given market. It allows Nomics to get a simple snapshot of open orders.

## Parameters

- `market` **Required** A market ID from the `/markets` endpoint

## Response

JSON object of all bids and asks that are currently open for the provided market, with the following properties:

- `bids` **Required** a list of all open bid orders
- `asks` **Required** as list of all open ask orders
- `timestamp` **Required** the timestamp this snapshot was created in RFC3339

Each order is a tuple with the following entries:

- `price` **Required** the price for one unit of the base currency expressed in the quote currency as a JSON number or numeric string
- `amount` **Required** the amount of the base currency available at this price point as a JSON number or numeric string

Example:

```json
{
  "bids": [[8123.45678, 10.0]],
  "asks": [[8120.0, 5.0]],
  "timestamp": "2006-01-02T15:04:05.999Z"
}
```

Bids **must be sorted in descending order** and asks **must be sorted in ascending order**. This means the first bid is the best bid and the first ask is the best ask.

When returning orders, perform as little aggregation as possible (ideally none) and include as many orders as possible (ideally all).
