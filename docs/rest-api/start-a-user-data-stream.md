---
title: Start a user data stream
description: "Start a new user data stream. Security type: USER_STREAM."
method: POST
---

```
POST /api/v3/userDataStream
```
Start a new user data stream. The stream will close after 60 minutes unless a keepalive is sent.

**Weight:**
1

## Parameters
NONE

## Response
```javascript
{
  "listenKey": "pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1"
}
```
