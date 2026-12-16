---
title: Old trade lookup
description: Get older trades.
openapi: GET /api/v3/historicalTrades
security: MARKET_DATA
---

**Weight:**
5

## Parameters

Name | Description
------------ | ------------
limit | Default 500; max 1000.
fromId | TradeId to fetch from. Default gets most recent trades.

## Response
```javascript
[
  {
    "id": 28457,
    "price": "4.00000100",
    "qty": "12.00000000",
    "quoteQty": "48.000012",
    "time": 1499865549590,
    "isBuyerMaker": true,
    "isBestMatch": true
  }
]
```
