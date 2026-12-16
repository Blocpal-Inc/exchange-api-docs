---
title: Keep a listenKey alive
description: Keepalive a user data stream to prevent a time out.
method: PUT
---

```
PUT /api/v1/userDataStream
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
