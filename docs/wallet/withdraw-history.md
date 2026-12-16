# Withdraw history

> Get your past withdrawals.

`GET https://api.blocpal.com/sapi/v1/capital/withdraw/history`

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
| `withdrawOrderId` | string | no |  |
| `status` | string | no | (0: Email Sent, 1: Cancelled, 2: Awaiting Approval, 3: Rejected, 4: Processing, 5: Failure, 6: Completed) |
| `offset` | integer<int32> | no |  |
| `limit` | string | no | Default: 1000, Max: 1000 |
| `startTime` | string | no | Default: 90 days from current timestamp |
| `endTime` | string | no | Default: present timestamp |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `id` | string |  |
| `amount` | string |  |
| `address` | string |  |
| `addressTag` | string |  |
| `coin` | string |  |
| `txId` | string |  |
| `withdrawOrderId` | string |  |
| `network` | string |  |
| `transferType` | integer<int32> |  |
| `transactionFee` | string |  |
| `confirmNo` | integer<int32> |  |
| `applyTime` | string |  |
| `status` | integer<int32> |  |
| `info` | string |  |

```json
[
  {
    "id": "<string>",
    "amount": "<string>",
    "address": "<string>",
    "addressTag": "<string>",
    "coin": "<string>",
    "txId": "<string>",
    "withdrawOrderId": "<string>",
    "network": "<string>",
    "transferType": 0,
    "transactionFee": "<string>",
    "confirmNo": 0,
    "applyTime": "<string>",
    "status": 0,
    "info": "<string>"
  }
]
```
