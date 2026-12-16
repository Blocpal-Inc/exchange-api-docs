---
title: Sub-account assets
description: Not available yet. Fetch sub-account assets. For the master account.
method: GET
---

```
GET   /wapi/v3/sub-account/assets.html (HMAC SHA256)
```

**Weight:**
1

## Parameters

Name | Type | Mandatory | Description
------------ | ------------ | ------------ | ------------
email | STRING | YES  | Sub account email
recvWindow | LONG | NO  
timestamp | LONG | YES  
symbol | STRING | NO

## Response
```javascript
{

    "success":true,
    "balances":[
        {
            "asset":"ADA",
            "free":10000,
            "locked":0
        },
        {
            "asset":"BNB",
            "free":10003,
            "locked":0
        },
        {
            "asset":"BTC",
            "free":11467.6399,
            "locked":0
        },
        {
            "asset":"ETH",
            "free":10004.995,
            "locked":0
        },
        {
            "asset":"USDT",
            "free":11652.14213,
            "locked":0
        }
    ]
}
```
