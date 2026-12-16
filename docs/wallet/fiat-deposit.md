# Fiat deposit

> Request a fiat deposit into your account, such as CAD by Interac e-Transfer.

`POST https://api.blocpal.com/sapi/v1/fiat/deposit`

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
| `currency` | string | no | The fiat currency to deposit, for example CAD |
| `apiPaymentMethod` | string | no | The payment method: the network to collect the deposit through, for example etransfer (Interac e-Transfer). Upper or lower case. |
| `amount` | string | no | The amount to deposit |
| `clientDepositId` | string | no | Optional: the ID of the deposit in your system (128 characters max) |
| `address` | string | no | Optional: the address (aka account) to pull the deposit from. Left out on a payment method that collects from the account's own email address (etransfer), the email address on the account is used. |
| `name` | string | no | Optional: the display label of this address in the Address Book of the UI (200 characters max). When sent it replaces the label the address already has; left out, the existing label is kept. |
| `code` | string | no | 2FA Code - If 2FA for API deposits / withdrawals is enabled on the account |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `code` | string | 000000 on success |
| `message` | string |  |
| `data` | object |  |
| `data.orderId` | string | The exchange withdrawal id |

```json
{
  "code": "<string>",
  "message": "<string>",
  "data": {
    "orderId": "<string>"
  }
}
```
