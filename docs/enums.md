---
title: Terminology and enums
description: The words the API uses, and every value an enum field can take.
---

## Terminology
* `base asset` refers to the asset that is the `quantity` of a symbol.
* `quote asset` refers to the asset that is the `price` of a symbol.

## ENUM definitions
**Symbol status (status):**

* PRE_TRADING
* TRADING
* POST_TRADING
* END_OF_DAY
* HALT
* AUCTION_MATCH
* BREAK

**Symbol type:**

* SPOT

**Order status (status):**

* NEW
* PARTIALLY_FILLED
* FILLED
* CANCELED
* PENDING_CANCEL (currently unused)
* REJECTED
* EXPIRED

**OCO Status (listStatusType):**
* RESPONSE
* EXEC_STARTED
* ALL_DONE

**OCO Order Status (listOrderStatus):**
* EXECUTING
* ALL_DONE
* REJECT

**ContingencyType**
* OCO

**Order types (orderTypes, type):**

* LIMIT
* LIMIT_MAKER
* MARKET
* STOP_LOSS  (not yet supported)
* STOP_LOSS_LIMIT  (not yet supported)
* TAKE_PROFIT  (note yet supported)
* TAKE_PROFIT_LIMIT  (not yet supported)

**Order side (side):**

* BUY
* SELL

**Time in force (timeInForce):**

* GTC
* IOC
* FOK  (not yet supported)

**Kline/Candlestick chart intervals:**

m &rarr; minutes; h &rarr; hours; d &rarr; days; w &rarr; weeks; M &rarr; months

  - 1m
  - 3m
  - 5m
  - 15m
  - 30m
  - 1h
  - 2h
  - 4h
  - 6h
  - 8h
  - 12h
  - 1d
  - 3d
  - 1w
  - 1M

**Rate limiters (rateLimitType)**
* REQUEST_WEIGHT

    ```json
    {
      "rateLimitType": "REQUEST_WEIGHT",
      "interval": "MINUTE",
      "intervalNum": 1,
      "limit": 1200
    }
    ```

* ORDERS

    ```json
    {
      "rateLimitType": "ORDERS",
      "interval": "SECOND",
      "intervalNum": 1,
      "limit": 10
    }
    ```
* RAW_REQUESTS

    ```json
    {
      "rateLimitType": "RAW_REQUESTS",
      "interval": "MINUTE",
      "intervalNum": 5,
      "limit": 5000
    }
    ```

**Rate limit intervals (interval)**

* SECOND
* MINUTE
* DAY
