# Candlesticks

> Kline/candlestick bars for a symbol.

`GET https://api.blocpal.com/api/v3/klines`

Also at `/api/v1/klines`, its older address.

Klines are uniquely identified by their open time.

**Weight:**
1

## Query parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | string | yes |  |
| `interval` | string | yes | 1m 3m 5m 15m 30m 1h 2h 4h 6h 8h 12h 1d 3d 1w 1M |
| `startTime` | integer<int64> | no |  |
| `endTime` | integer<int64> | no |  |
| `limit` | integer<int32> | no | Default 500; max 1000. Default 500. |

* m -> minutes; h -> hours; d -> days; w -> weeks; M -> months
* If startTime and endTime are not sent, the most recent klines are returned.

## Response

```javascript
[
  [
    1499040000000,      // Open time
    "0.01634790",       // Open
    "0.80000000",       // High
    "0.01575800",       // Low
    "0.01577100",       // Close
    "148976.11427815",  // Volume
    1499644799999,      // Close time
    "2434.19055334",    // Quote asset volume
    308,                // Number of trades
    "1756.87402397",    // Taker buy base asset volume
    "28.46694368",      // Taker buy quote asset volume
    "17928899.62484339" // Ignore.
  ]
]
```
