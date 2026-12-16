# Deposit history (wapi)

> Fetch deposit history.

`GET https://api.blocpal.com/wapi/v3/depositHistory.html`

**Weight:**
1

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
| `asset` | string | no |  |
| `status` | integer<int32> | no | 0(0:pending,6: credited but cannot withdraw, 1:success) |
| `startTime` | integer<int64> | no |  |
| `endTime` | integer<int64> | no |  |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `depositList` | object[] |  |
| `depositList.insertTime` | integer<int64> |  |
| `depositList.amount` | number |  |
| `depositList.asset` | string |  |
| `depositList.address` | string |  |
| `depositList.addressTag` | string |  |
| `depositList.txId` | string |  |
| `depositList.status` | integer<int32> |  |
| `success` | boolean |  |
| `msg` | string |  |

```javascript
{
    "depositList": [
        {
            "insertTime": 1508198532000,
            "amount": 0.04670582,
            "asset": "ETH",
            "address": "0x6915f16f8791d0a1cc2bf47c13a6b2a92000504b",
            "txId": "0xdf33b22bdb2b28b1f75ccd201a4a4m6e7g83jy5fc5d5a9d1340961598cfcb0a1",
            "status": 1
        },
        {
            "insertTime": 1508298532000,
            "amount": 1000,
            "asset": "XMR",
            "address": "463tWEBn5XZJSxLU34r6g7h8jtxuNcDbjLSjkn3XAXHCbLrTTErJrBWYgHJQyrCwkNgYvyV3z8zctJLPCZy24jvb3NiTcTJ",
            "addressTag": "342341222",
            "txId": "b3c6219639c8ae3f9cf010cdc24fw7f7yt8j1e063f9b4bd1a05cb44c4b6e2509",
            "status": 1
        }
    ],
    "success": true
}
```
