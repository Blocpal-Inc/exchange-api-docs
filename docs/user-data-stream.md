---
title: User data streams
description: Balance and order updates for your account, pushed over a websocket you open with a listenKey.
---

## General WSS information
* The base API endpoint is: **https://api.blocpal.com**
* A User Data Stream `listenKey` is valid for 60 minutes after creation.
* Doing a `PUT` on a `listenKey` will extend its validity for 60 minutes.
* Doing a `DELETE` on a `listenKey` will close the stream.
* The base websocket endpoint is: **wss://api.blocpal.com:443**
* User Data Streams are accessed at **/ws/\<listenKey\>**
* A single connection to **api.blocpal.com** is only valid for 24 hours; expect to be disconnected at the 24 hour mark
* User data stream payloads are **not guaranteed** to be in order during heavy periods; **make sure to order your updates using E**
