---
title: All mini tickers
description: Not available yet. 24hr rolling window mini-ticker statistics for all symbols that changed in an array.
---

24hr rolling window mini-ticker statistics for all symbols that changed in an array. These are NOT the statistics of the UTC day, but a 24hr rolling window for the previous 24hrs. Note that only tickers that have changed will be present in the array.

**Stream Name:** `!miniTicker@arr`

**Update Speed:** 1000ms

## Payload
```javascript
[
  {
    // Same as <symbol>@miniTicker payload
  }
]
```
