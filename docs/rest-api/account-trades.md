# Account trades

> Get trades for a specific account and symbol.

`GET https://api.blocpal.com/api/v3/myTrades`

**Weight:**
5 with symbol

## Authorization

Security type `USER_DATA`: send your API key, and sign the request with your secret key ([how](/docs/authentication#endpoint-security-type)).

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `X-MBX-APIKEY` | string (header) | yes | Your API key. |
| `timestamp` | integer | yes | When you sent the request, in milliseconds since 1 January 1970 (UTC). |
| `recvWindow` | integer | no | How many milliseconds after `timestamp` the request may still be carried out. At most 60000. Default 5000. |
| `signature` | string | yes | HMAC SHA256 of the query string and body, keyed with your secret key. Send it last. |

## Query parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | string | yes |  |
| `orderId` | integer<int64> | no | This can only be used in combination with symbol. |
| `fromId` | integer<int64> | no | TradeId to fetch from. Default gets most recent trades. |
| `startTime` | integer<int64> | no |  |
| `endTime` | integer<int64> | no |  |
| `limit` | integer<int32> | no | Default 500; max 1000. Default 500. |

**Notes:**
* If `fromId` is set, it will get orders >= that `fromId`.
Otherwise most recent orders are returned.

## Response

| Name | Type | Description |
| --- | --- | --- |
| `symbol` | string |  |
| `id` | integer<int64> |  |
| `orderId` | integer<int64> |  |
| `price` | string |  |
| `qty` | string |  |
| `quoteQty` | string |  |
| `commission` | string |  |
| `commissionAsset` | string |  |
| `time` | integer<int64> |  |
| `isBuyer` | boolean |  |
| `isMaker` | boolean |  |
| `isBestMatch` | boolean |  |

```javascript
[
  {
    "symbol": "BNBBTC",
    "id": 28457,
    "orderId": 100234,
    "orderListId": -1,
    "price": "4.00000100",
    "qty": "12.00000000",
    "quoteQty": "48.000012",
    "commission": "10.10000000",
    "commissionAsset": "BNB",
    "time": 1499865549590,
    "isBuyer": true,
    "isMaker": false,
    "isBestMatch": true
  }
]
```
