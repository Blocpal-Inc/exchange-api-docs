---
title: Sub-account transfer history
description: Not available yet. Fetch transfer history list. For the master account.
method: GET
---

```
GET   /wapi/v3/sub-account/transfer/history.html (HMAC SHA256)
```

**Weight:**
1

## Parameters

Name | Type | Mandatory | Description
------------ | ------------ | ------------ | ------------
email | STRING | YES | Sub-account email
startTime | LONG | NO | Default return the history with in 100 days
endTime | LONG | NO | Default return the history with in 100 days
page | INT | NO | Default value: 1
limit | INT | NO | Default value: 500
recvWindow | LONG | NO  
timestamp | LONG | YES  

## Response
```javascript
{
    "success":true,
    "transfers":[
        {
            "from":"aaa@test.com",
            "to":"bbb@test.com",
            "asset":"BTC",
            "qty":"1",
            "time":1544433328000
        },
        {
            "from":"bbb@test.com",
            "to":"ccc@test.com",
            "asset":"ETH",
            "qty":"2",
            "time":1544433328000
        }
    ]
}
```
