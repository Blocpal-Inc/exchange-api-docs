# All orders

> Get all account orders; active, canceled, or filled.

`GET https://api.blocpal.com/api/v3/allOrders`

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
| `symbol` | string | no |  |
| `orderId` | integer<int64> | no |  |
| `limit` | integer<int32> | no | Default 500; max 500. Default 500. |

**Notes:**
* If `orderId` is set, it will get orders >= that `orderId`. Otherwise most recent orders are returned.
* For some historical orders `cummulativeQuoteQty` will be < 0, meaning the data is not available at this time.

## Response

| Name | Type | Description |
| --- | --- | --- |
| `symbol` | string |  |
| `orderId` | integer<int64> |  |
| `orderListId` | integer<int64> |  |
| `clientOrderId` | string |  |
| `price` | string |  |
| `origQty` | string |  |
| `executedQty` | string |  |
| `cummulativeQuoteQty` | string |  |
| `status` | string |  |
| `timeInForce` | string |  |
| `type` | string |  |
| `side` | string |  |
| `stopPrice` | string |  |
| `trailingStopPercent` | string |  |
| `icebergQty` | string |  |
| `time` | integer<int64> |  |
| `updateTime` | integer<int64> |  |
| `origQuoteOrderQty` | string |  |
| `commission` | string |  |
| `commissionAsset` | string |  |
| `isWorking` | boolean |  |

```javascript
[
  {
    "symbol": "LTCBTC",
    "orderId": 1,
    "orderListId": -1, //Unless OCO, the value will always be -1
    "clientOrderId": "myOrder1",
    "price": "0.1",
    "origQty": "1.0",
    "executedQty": "0.0",
    "cummulativeQuoteQty": "0.0",
    "status": "NEW",
    "timeInForce": "GTC",
    "type": "LIMIT",
    "side": "BUY",
    "stopPrice": "0.0",
    "icebergQty": "0.0",
    "time": 1499827319559,
    "updateTime": 1499827319559,
    "isWorking": true,
    "commission: "0.00001",
    "commissionAsset: "LTC"
  }
]
```
