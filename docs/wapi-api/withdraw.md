---
title: Withdraw (wapi)
description: Submit a withdraw request.
openapi: POST /wapi/v3/withdraw.html
security: USER_DATA
---

**Weight:**
1

## Parameters

Name | Description
------------ | ------------
addressTag | Secondary address identifier for coins like XRP,XMR etc.
name | Description of the address
code | Two factor auth code (Yubikey, Google Auth, or SMS) if API WITHDRAWAL is enabled for 2FA in UI

## Response
```javascript
{
    "msg": "success",
    "success": true,
    "id":"7213fea8e94b4a5593d507237e5a555b"
}
```
