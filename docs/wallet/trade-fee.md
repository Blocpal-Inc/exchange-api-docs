# Trade fee

> Get your trade fees, for every symbol or one.

`GET https://api.blocpal.com/sapi/v1/asset/tradeFee`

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

## Response

| Name | Type | Description |
| --- | --- | --- |
| `symbol` | string |  |
| `makerCommission` | string |  |
| `takerCommission` | string |  |

```json
[
  {
    "symbol": "<string>",
    "makerCommission": "<string>",
    "takerCommission": "<string>"
  }
]
```
