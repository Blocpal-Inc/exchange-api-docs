# Withdraw history (wapi)

> Fetch withdraw history.

`GET https://api.blocpal.com/wapi/v3/withdrawHistory.html`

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
| `status` | enum<string> | no | 0(0:Email Sent,1:Cancelled 2:Awaiting Approval 3:Rejected 4:Processing 5:Failure 6Completed) One of: `EMAIL_SENT`, `CANCELLED`, `AWAITING_APPROVAL`, `REJECTED`, `PROCESSING`, `FAILURE`, `COMPLETED`. |
| `startTime` | integer<int64> | no |  |
| `endTime` | integer<int64> | no |  |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `withdrawList` | object[] |  |
| `withdrawList.id` | string |  |
| `withdrawList.amount` | string |  |
| `withdrawList.address` | string |  |
| `withdrawList.addressTag` | string |  |
| `withdrawList.asset` | string |  |
| `withdrawList.txId` | string |  |
| `withdrawList.applyTime` | string |  |
| `withdrawList.successTime` | string |  |
| `withdrawList.status` | integer<int32> |  |
| `success` | boolean |  |
| `msg` | string |  |

```javascript
{
    "withdrawList": [
        {
            "id":"7213fea8e94b4a5593d507237e5a555b",
            "amount": 0.99,
	    "transactionFee": 0.01,
            "address": "0x6915f16f8791d0a1cc2bf47c13a6b2a92000504b",
            "asset": "ETH",
            "txId": "0xdf33b22bdb2b28b1f75ccd201a4a4m6e7g83jy5fc5d5a9d1340961598cfcb0a1",
            "applyTime": 1508198532000,
            "status": 4
        },
        {
            "id":"7213fea8e94b4a5534ggsd237e5a555b",
            "amount": 999.9999,
	    "transactionFee": 0.0001,
            "address": "463tWEBn5XZJSxLU34r6g7h8jtxuNcDbjLSjkn3XAXHCbLrTTErJrBWYgHJQyrCwkNgYvyV3z8zctJLPCZy24jvb3NiTcTJ",
            "addressTag": "342341222",
            "txId": "b3c6219639c8ae3f9cf010cdc24fw7f7yt8j1e063f9b4bd1a05cb44c4b6e2509",
            "asset": "XMR",
            "applyTime": 1508198532000,
            "status": 4
        }
    ],
    "success": true
}
```
