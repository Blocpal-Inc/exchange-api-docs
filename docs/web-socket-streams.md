---
title: Web socket streams
description: Live trades, candles, tickers and order books over a websocket at wss://api.blocpal.com:443.
---

## General WSS information
* The base endpoint is: `wss://api.blocpal.com:443`
* Streams can be accessed either in a single raw stream or in a combined stream
* Raw streams are accessed at `/ws/\<streamName\>`
* Combined streams are accessed at `/stream?streams=\<streamName1\>/\<streamName2\>/\<streamName3\>`
* Combined stream events are wrapped as follows: `{"stream":"\<streamName\>","data":\<rawPayload\>}`
* All symbols for streams are **lowercase**
* A single connection to `api.blocpal.com` is only valid for 24 hours; expect to be disconnected at the 24 hour mark
* The websocket server will send a `ping frame` every 3 minutes. If the websocket server does not receive a `pong frame` back from the connection within a 10 minute period, the connection will be disconnected. Unsolicited `pong frames` are allowed.
