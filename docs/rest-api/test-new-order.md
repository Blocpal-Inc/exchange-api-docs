---
title: Test new order
description: "Test new order creation and signature/recvWindow long. Security type: TRADE."
method: POST
---

```
POST /api/v3/order/test (HMAC SHA256)
```
Creates and validates a new order but does not send it into the matching engine.

**Weight:**
1

## Parameters

Same as `POST /api/v3/order`

## Response
```javascript
{}
```
