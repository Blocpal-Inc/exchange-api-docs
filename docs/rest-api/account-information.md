# Account information

> Get current account information.

`GET https://api.blocpal.com/api/v3/account`

**Weight:**
5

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
| `makerCommission` | number |  |
| `takerCommission` | number |  |
| `buyerCommission` | number |  |
| `sellerCommission` | number |  |
| `canTrade` | boolean |  |
| `canWithdraw` | boolean |  |
| `canDeposit` | boolean |  |
| `updateTime` | integer<int64> |  |
| `accountNumber` | string |  |
| `balances` | object[] |  |
| `balances.asset` | string |  |
| `balances.free` | string |  |
| `balances.locked` | string |  |
| `balances.orderLocked` | string |  |
| `balances.withdrawLocked` | string |  |

```javascript
{
  "makerCommission": 15,
  "takerCommission": 15,
  "buyerCommission": 0,
  "sellerCommission": 0,
  "canTrade": true,
  "canWithdraw": true,
  "canDeposit": true,
  "updateTime": 123456789,
  "accountType": "SPOT",
  "balances": [
    {
      "asset": "BTC",
      "free": "4723846.89208129",
      "locked": "0.00000000"
    },
    {
      "asset": "LTC",
      "free": "4763368.68006011",
      "locked": "0.00000000"
    }
  ]
}
```
