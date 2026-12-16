# All coins

> Get the details of every asset available to you.

`GET https://api.blocpal.com/sapi/v1/capital/config/getall`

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
| `freeze` | string |  |
| `ipoable` | string |  |
| `ipoing` | string |  |
| `storage` | string |  |
| `coin` | string |  |
| `depositAllEnable` | boolean |  |
| `free` | string |  |
| `isLegalMoney` | boolean |  |
| `locked` | string |  |
| `name` | string |  |
| `trading` | boolean |  |
| `withdrawAllEnable` | boolean |  |
| `withdrawing` | string |  |
| `networkList` | object[] |  |
| `networkList.withdrawIntegerMultiple` | string |  |
| `networkList.withdrawMax` | string |  |
| `networkList.resetAddressStatus` | boolean |  |
| `networkList.addressRegex` | string |  |
| `networkList.coin` | string |  |
| `networkList.depositDesc` | string |  |
| `networkList.depositEnable` | boolean |  |
| `networkList.isDefault` | boolean |  |
| `networkList.memoRegex` | string |  |
| `networkList.minConfirm` | integer<int32> |  |
| `networkList.name` | string |  |
| `networkList.network` | string |  |
| `networkList.specialTips` | string |  |
| `networkList.unLockConfirm` | integer<int32> |  |
| `networkList.withdrawDesc` | string |  |
| `networkList.withdrawEnable` | boolean |  |
| `networkList.withdrawFee` | string |  |
| `networkList.withdrawMin` | string |  |
| `networkList.sameAddress` | boolean |  |

```json
[
  {
    "freeze": "<string>",
    "ipoable": "<string>",
    "ipoing": "<string>",
    "storage": "<string>",
    "coin": "<string>",
    "depositAllEnable": true,
    "free": "<string>",
    "isLegalMoney": true,
    "locked": "<string>",
    "name": "<string>",
    "trading": true,
    "withdrawAllEnable": true,
    "withdrawing": "<string>",
    "networkList": [
      {
        "withdrawIntegerMultiple": "<string>",
        "withdrawMax": "<string>",
        "resetAddressStatus": true,
        "addressRegex": "<string>",
        "coin": "<string>",
        "depositDesc": "<string>",
        "depositEnable": true,
        "isDefault": true,
        "memoRegex": "<string>",
        "minConfirm": 0,
        "name": "<string>",
        "network": "<string>",
        "specialTips": "<string>",
        "unLockConfirm": 0,
        "withdrawDesc": "<string>",
        "withdrawEnable": true,
        "withdrawFee": "<string>",
        "withdrawMin": "<string>",
        "sameAddress": true
      }
    ]
  }
]
```
