# Fiat withdraw

> Request a fiat withdrawal from your account, by Interac e-Transfer or EFT.

`POST https://api.blocpal.com/sapi/v2/fiat/withdraw`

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
| `currency` | string | no | The fiat currency to withdraw, for example CAD |
| `apiPaymentMethod` | string | no | The payment method: the network to send the withdrawal through, for example etransfer (Interac e-Transfer) or eft. Upper or lower case. |
| `amount` | string | no | The amount to withdraw; the network fee is taken out of it |
| `accountInfo` | string | no | The destination account, a JSON object as text: {"accountNumber": "..."}. accountNumber is the address of the withdrawal on the payment method (etransfer: an email address or a bank account, eft: a bank account). No other field is accepted. |
| `addressTag` | string | no | Optional: the secondary identifier of the address on the payment method (eft: the reference) |
| `withdrawOrderId` | string | no | Optional: the ID of the withdrawal in your system (128 characters max) |
| `name` | string | no | Optional: the display label of this address in the Address Book of the UI (200 characters max) |
| `code` | string | no | Required when you have turned on 2FA API Withdrawal in your Account Profile Security |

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
