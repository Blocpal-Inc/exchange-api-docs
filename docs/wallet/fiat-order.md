# Fiat order

> Get one fiat deposit or withdrawal.

`GET https://api.blocpal.com/sapi/v1/fiat/get-order-detail`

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
| `orderNo` | string | no | The orderId answered by /sapi/v1/fiat/deposit or /sapi/v2/fiat/withdraw |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `code` | string | 000000 on success |
| `message` | string |  |
| `data` | object |  |
| `data.orderId` | string | The exchange withdrawal id |

```json
{
  "code": "<string>",
  "message": "<string>",
  "data": {
    "orderId": "<string>"
  }
}
```
