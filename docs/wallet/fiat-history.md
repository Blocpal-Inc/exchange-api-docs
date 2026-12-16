# Fiat history

> Get your past fiat deposits and withdrawals.

`GET https://api.blocpal.com/sapi/v1/fiat/orders`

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
| `transactionType` | string | no | 0: deposit, 1: withdraw |
| `beginTime` | string | no | Default: 30 days before the current timestamp, when neither beginTime nor endTime is sent |
| `endTime` | string | no | Default: present timestamp |
| `page` | string | no | Default: 1 |
| `rows` | string | no | Default: 100, Max: 500 |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `code` | string | 000000 on success |
| `message` | string |  |
| `data` | object[] |  |
| `data.orderNo` | string | The exchange id of the order: orderId of /sapi/v1/fiat/deposit, id of the withdrawal request |
| `data.fiatCurrency` | string |  |
| `data.indicatedAmount` | string | The amount requested |
| `data.amount` | string | The amount of the order |
| `data.totalFee` | string |  |
| `data.method` | string | The network of the order, for example ETRANSFER |
| `data.status` | string | Processing, Successful, Failed or Expired |
| `data.createTime` | integer<int64> |  |
| `data.updateTime` | integer<int64> |  |
| `total` | integer<int64> | The count of all orders the request matches, across pages |
| `success` | boolean |  |

```json
{
  "code": "<string>",
  "message": "<string>",
  "data": [
    {
      "orderNo": "<string>",
      "fiatCurrency": "<string>",
      "indicatedAmount": "<string>",
      "amount": "<string>",
      "totalFee": "<string>",
      "method": "<string>",
      "status": "<string>",
      "createTime": 0,
      "updateTime": 0
    }
  ],
  "total": 0,
  "success": true
}
```
