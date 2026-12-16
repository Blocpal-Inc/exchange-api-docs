# Test new order

> Test new order creation and signature/recvWindow long.

`POST https://api.blocpal.com/api/v3/order/test`

Creates and validates a new order but does not send it into the matching engine.

**Weight:**
1

## Authorization

Security type `TRADE`: send your API key, and sign the request with your secret key ([how](/docs/authentication#endpoint-security-type)).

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
| `side` | enum<string> | yes | One of: `BUY`, `SELL`. |
| `type` | enum<string> | yes | One of: `LIMIT`, `MARKET`, `STOP_LOSS`, `STOP_LOSS_LIMIT`, `TAKE_PROFIT`, `TAKE_PROFIT_LIMIT`, `TRAILING_STOP`, `TRAILING_STOP_LIMIT`, `LIMIT_MAKER`. |
| `timeInForce` | enum<string> | no | One of: `GTC`, `IOC`, `FOK`. |
| `quantity` | number | no |  |
| `quoteOrderQty` | number | no |  |
| `price` | number | no |  |
| `newClientOrderId` | string | no |  |
| `stopPrice` | number | no |  |
| `icebergQty` | number | no |  |
| `newOrderResponseType` | enum<string> | no | One of: `ACK`, `RESULT`, `FULL`. Default RESULT. |

Same as `POST /api/v3/order`

## Response

```javascript
{}
```
