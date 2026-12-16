# API trading status

> Get your account's API trading status.

`GET https://api.blocpal.com/sapi/v1/account/apiTradingStatus`

## Authorization

Security type `USER_DATA`: send your API key, and sign the request with your secret key ([how](/docs/authentication#endpoint-security-type)).

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `X-MBX-APIKEY` | string (header) | yes | Your API key. |
| `timestamp` | integer | yes | When you sent the request, in milliseconds since 1 January 1970 (UTC). |
| `recvWindow` | integer | no | How many milliseconds after `timestamp` the request may still be carried out. At most 60000. Default 5000. |
| `signature` | string | yes | HMAC SHA256 of the query string and body, keyed with your secret key. Send it last. |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `data` | object |  |
| `data.plannedRecoverTime` | integer<int32> |  |
| `data.triggerCondition` | object |  |
| `data.triggerCondition.gcr` | integer<int32> |  |
| `data.triggerCondition.ifer` | integer<int32> |  |
| `data.triggerCondition.ufr` | integer<int32> |  |
| `data.updateTime` | integer<int64> |  |
| `data.locked` | boolean |  |

```json
{
  "data": {
    "plannedRecoverTime": 0,
    "triggerCondition": {
      "gcr": 0,
      "ifer": 0,
      "ufr": 0
    },
    "updateTime": 0,
    "locked": true
  }
}
```
