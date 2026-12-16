---
title: Keep a user data stream alive
description: Keepalive a user data stream to prevent a time out.
openapi: PUT /api/v3/userDataStream
security: USER_STREAM
---

Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.

**Weight:**
1

## Response
```javascript
{}
```
