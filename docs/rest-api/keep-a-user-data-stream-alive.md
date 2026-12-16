---
title: Keep a user data stream alive
description: "Keepalive a user data stream to prevent a time out. Security type: USER_STREAM."
method: PUT
---

```
PUT /api/v3/userDataStream
```
Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.

**Weight:**
1

## Parameters

Name | Type | Mandatory | Description
------------ | ------------ | ------------ | ------------
listenKey | STRING | YES

## Response
```javascript
{}
```
