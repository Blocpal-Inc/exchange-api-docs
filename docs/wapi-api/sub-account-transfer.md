---
title: Sub-account transfer
description: Not available yet. Execute sub-account transfer. For the master account.
method: POST
---

```
POST   /wapi/v3/sub-account/transfer.html (HMAC SHA256)
```

**Weight:**
1

## Parameters

Name | Type | Mandatory | Description
------------ | ------------ | ------------ | ------------
fromEmail | STRING | YES | Sender email
toEmail | STRING | YES | Recipient email
asset | STRING | YES
amount | DECIMAL | YES
recvWindow | LONG | NO  
timestamp | LONG | YES  

## Response
```javascript
{
    "success":true,
    "txnId":"2966662589"
}

```
