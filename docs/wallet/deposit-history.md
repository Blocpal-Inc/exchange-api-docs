# Deposit history

> Get your past deposits.

`GET https://api.blocpal.com/sapi/v1/capital/deposit/hisrec`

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
| `coin` | string | no |  |
| `status` | string | no | (0: Pending, 1: Success, 6: Credited but cannot withdraw, 7: Wrong Deposit, 8: Waiting User confirm) |
| `startTime` | string | no | Default: 90 days from current timestamp |
| `endTime` | string | no | Default: present timestamp |
| `offset` | string | no | Default:0 |
| `limit` | string | no | Default:1000, Max:1000 |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `amount` | string |  |
| `coin` | string |  |
| `network` | string |  |
| `status` | integer<int32> |  |
| `address` | string |  |
| `addressTag` | string |  |
| `txId` | string |  |
| `insertTime` | integer<int64> |  |
| `transferType` | integer<int32> |  |
| `confirmTimes` | string |  |
| `unlockConfirm` | string |  |

```json
[
  {
    "amount": "<string>",
    "coin": "<string>",
    "network": "<string>",
    "status": 0,
    "address": "<string>",
    "addressTag": "<string>",
    "txId": "<string>",
    "insertTime": 0,
    "transferType": 0,
    "confirmTimes": "<string>",
    "unlockConfirm": "<string>"
  }
]
```
