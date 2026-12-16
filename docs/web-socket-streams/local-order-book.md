---
title: Local order book
description: How to keep a correct copy of an order book from a depth snapshot and the diff. depth stream.
---

1. Open a stream to **wss://api.blocpal.com:443/ws/XMRBTC@depth**.
2. Buffer the events you receive from the stream.
3. Get a depth snapshot from **https://api.blocpal.com/api/v1/depth?symbol=XMRBTC&limit=1000** .
4. Drop any event where `u` is <= `lastUpdateId` in the snapshot.
5. The first processed event should have `U` <= `lastUpdateId`+1 **AND** `u` >= `lastUpdateId`+1.
6. While listening to the stream, each new event's `U` should be equal to the previous event's `u`+1.
7. The data in each event is the **absolute** quantity for a price level.
8. If the quantity is 0, **remove** the price level.
9. Receiving an event that removes a price level that is not in your local order book can happen and is normal.
