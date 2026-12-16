---
title: Deposit address
description: "Fetch deposit address. Security type: USER_DATA."
method: GET
---

```
GET  /wapi/v3/depositAddress.html (HMAC SHA256)
```

**Weight:**
1

## Parameters

Name | Type | Mandatory | Description
------------ | ------------ | ------------ | ------------
asset | STRING | YES	
status | Boolean |NO
recvWindow | LONG | NO	
timestamp | LONG | YES	

## Response
```javascript
{
    "address": "0x6915f16f8791d0a1cc2bf47c13a6b2a92000504b",
    "success": true,
    "addressTag": "1231212",
    "asset": "BNB"
}

```
