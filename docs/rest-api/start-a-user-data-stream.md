---
title: Start a user data stream
description: Start a new user data stream.
openapi: POST /api/v3/userDataStream
security: USER_STREAM
---

Start a new user data stream. The stream will close after 60 minutes unless a keepalive is sent.

**Weight:**
1

## Response
```javascript
{
  "listenKey": "pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1"
}
```
