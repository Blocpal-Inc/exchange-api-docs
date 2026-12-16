---
title: Price ticker
description: Latest price for a symbol or symbols.
method: GET
---

```
GET /api/v3/ticker/price
```

**Weight:**
1 for a single symbol; **2** when the symbol parameter is omitted

## Parameters

Name | Type | Mandatory | Description
------------ | ------------ | ------------ | ------------
symbol | STRING | NO |

* If the symbol is not sent, prices for all symbols will be returned in an array.

## Response
```javascript
{
  "symbol": "LTCBTC",
  "price": "4.00000200"
}
```
OR
```javascript
[
  {
    "symbol": "LTCBTC",
    "price": "4.00000200"
  },
  {
    "symbol": "ETHBTC",
    "price": "0.07946600"
  }
]
```
