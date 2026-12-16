# Account snapshot

> Get your account's balances. Snapshots of past days aren't available yet.

`GET https://api.blocpal.com/sapi/v1/accountSnapshot`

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
| `type` | string | yes | "SPOT", "MARGIN", "FUTURES" |
| `limit` | string | yes | min 7, max 30, default 7 |
| `startTime` | integer<int64> | no |  |
| `endTime` | integer<int64> | no |  |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `msg` | string |  |
| `code` | integer<int32> |  |
| `snapshotVos` | object[] |  |
| `snapshotVos.type` | string |  |
| `snapshotVos.data` | object |  |
| `snapshotVos.data.totalAssetOfBtc` | string |  |
| `snapshotVos.data.balances` | object[] |  |
| `snapshotVos.data.balances.asset` | string |  |
| `snapshotVos.data.balances.free` | string |  |
| `snapshotVos.data.balances.locked` | string |  |
| `snapshotVos.data.balances.orderLocked` | string |  |
| `snapshotVos.data.balances.withdrawLocked` | string |  |
| `snapshotVos.updateTime` | integer<int64> |  |

```json
{
  "msg": "<string>",
  "code": 0,
  "snapshotVos": [
    {
      "type": "<string>",
      "data": {
        "totalAssetOfBtc": "<string>",
        "balances": [
          {
            "asset": "<string>",
            "free": "<string>",
            "locked": "<string>",
            "orderLocked": "<string>",
            "withdrawLocked": "<string>"
          }
        ]
      },
      "updateTime": 0
    }
  ]
}
```
