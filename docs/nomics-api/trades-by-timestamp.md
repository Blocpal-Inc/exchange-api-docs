---
title: Trades by timestamp
description: Required (Discouraged). The /trades-by-timestamp endpoint is nearly identical to the /trades endpoint.
method: GET
---

```
GET /trades-by-timestamp
```

**If you implement `/trades` you do not need to implement `/trades-by-timestamp`.**

The `/trades-by-timestamp` endpoint is nearly identical to the `/trades` endpoint. The core difference is that the `since` parameter is an RFC3339 timestamp instead of an ID. Otherwise, the parameters and response are the same.

This endpoint is provided to maximum compatibility with exchanges that can't paginate trades based on ID. It is inferior to paging by ID because in extremely high volume instances there may be more trades executed at the same timestamp than fit on a single page, causing a gap in trade data. If possible, `/trades` should be used instead.

## Parameters

- `market` **Required** A market ID from the `/markets` endpoint
- `since` A timestamp from a previous `/trades-by-timestamp` response in RFC3339 format. If none is provided, the oldest trades should be returned

## Response

Same as `/trades`.
