# Aggregate trades

> Get compressed, aggregate trades.

`GET https://api.blocpal.com/api/v3/aggTrades`

Also at `/api/v1/aggTrades`, its older address.

Get compressed, aggregate trades. Trades that fill at the time, from the same
order, with the same price will have the quantity aggregated.

**Weight:**
1

## Query parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | string | yes |  |
| `fromId` | integer<int64> | no | ID to get aggregate trades from INCLUSIVE. |
| `startTime` | integer<int64> | no | Timestamp in ms to get aggregate trades from INCLUSIVE. |
| `endTime` | integer<int64> | no | Timestamp in ms to get aggregate trades until INCLUSIVE. |
| `limit` | integer<int32> | no | Default 500; max 1000. Default 500. |

* If both startTime and endTime are sent, time between startTime and endTime must be less than 1 hour.
* If fromId, startTime, and endTime are not sent, the most recent aggregate trades will be returned.

## Response

| Name | Type | Description |
| --- | --- | --- |
| `aggTradeId` | integer<int64> |  |
| `price` | string |  |
| `quantity` | string |  |
| `firstTradeId` | integer<int64> |  |
| `lastTradeId` | integer<int64> |  |
| `timestamp` | integer<int64> |  |
| `buyerMaker` | boolean |  |
| `bestMatch` | boolean |  |

```javascript
[
  {
    "a": 26129,         // Aggregate tradeId
    "p": "0.01633102",  // Price
    "q": "4.70443515",  // Quantity
    "f": 27781,         // First tradeId
    "l": 27781,         // Last tradeId
    "T": 1498793709153, // Timestamp
    "m": true,          // Was the buyer the maker?
    "M": true           // Was the trade the best price match?
  }
]
```
