---
title: Sub-account list
description: Not available yet. Fetch sub account list. For the master account.
method: GET
---

```
GET   /wapi/v3/sub-account/list.html (HMAC SHA256)
```

**Weight:**
1

## Parameters

Name | Type | Mandatory | Description
------------ | ------------ | ------------ | ------------
email | STRING | NO | Sub-account email
status | STRING | NO | Sub-account status: enabled or disabled
page | INT | NO | Default value: 1
limit | INT | NO | Default value: 500
recvWindow | LONG | NO  
timestamp | LONG | YES  

## Response
```javascript
{
    "success":true,
    "subAccounts":[
        {
            "email":"123@test.com",
            "status":"enabled",
            "activated":true,
            "mobile":"91605290",
            "gAuth":true,
            "createTime":1544433328000
        },
        {
            "email":"321@test.com",
            "status":"disabled",
            "activated":true,
            "mobile":"22501238",
            "gAuth":true,
            "createTime":1544433328000
        }
    ]
}
```
