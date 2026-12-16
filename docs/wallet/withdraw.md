# Withdraw

> Request a withdrawal from your account.

`POST https://api.blocpal.com/sapi/v1/capital/withdraw/apply`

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
| `withdrawOrderId` | string | no | client id for withdraw |
| `network` | string | no |  |
| `address` | string | no |  |
| `addressTag` | string | no | Secondary address identifier for coins like XRP,XMR etc. |
| `amount` | string | no |  |
| `transactionFeeFlag` | string | no | When making internal transfer, true for returning the fee to the destination account; false for returning the fee back to the departure account. Default false. |
| `name` | string | no | Description of the address. The upper limit of the address book is 200. Exceeding the limit will cause withdrawal failure. Space in name should be encoded into %20. |
| `walletType` | string | no | The wallet type for withdraw，0-spot wallet ，1-funding wallet. Default walletType is the current "selected wallet" under wallet->Fiat and Spot/Funding->Deposit |
| `code` | string | no | Required when you have turned on 2FA API Withdrawal in your Account Profile Security |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `msg` | string |  |
| `success` | boolean |  |
| `id` | string | The exchange withdrawal id |

```json
{
  "msg": "<string>",
  "success": true,
  "id": "<string>"
}
```
