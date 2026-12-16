---
title: System status (wapi)
description: Fetch system status.
openapi: GET /wapi/v3/systemStatus.html
---

## Response
```javascript
{ 
    "status": 0,              // 0: normal，1：system maintenance
    "msg": "normal"           // normal or system maintenance
}
```
