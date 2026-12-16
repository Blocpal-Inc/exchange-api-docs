# Old trade lookup

> Get older trades.

`GET https://api.blocpal.com/api/v3/historicalTrades`

Also at `/api/v1/historicalTrades`, its older address.

**Weight:**
5

## Authorization

Security type `MARKET_DATA`: send your API key ([how](/docs/authentication#endpoint-security-type)).

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `X-MBX-APIKEY` | string (header) | yes | Your API key. |

## Query parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | string | yes |  |
| `fromId` | integer<int64> | no | TradeId to fetch from. Default gets most recent trades. |
| `limit` | integer<int32> | no | Default 500; max 1000. Default 500. |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `id` | integer<int64> |  |
| `price` | string |  |
| `qty` | string |  |
| `time` | integer<int64> |  |
| `buyerMaker` | boolean |  |
| `bestMatch` | boolean |  |

```javascript
[
  {
    "id": 28457,
    "price": "4.00000100",
    "qty": "12.00000000",
    "quoteQty": "48.000012",
    "time": 1499865549590,
    "isBuyerMaker": true,
    "isBestMatch": true
  }
]
```
