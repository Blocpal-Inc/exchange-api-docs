# Request a deposit

> Ask for a deposit into your account.

`POST https://api.blocpal.com/bapi/v1/wallet/deposit`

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
| `asset` | string | no | The asset to use for this deposit |
| `clientDepositId` | string | no | The ID of the deposit in your system |
| `network` | string | no | The network to use for this deposit |
| `address` | string | no | The address (aka account) to pull the deposit from. Optional on a network that collects from the account's own email address (ETRANSFER); left out, the email address on the account is used. On an organization account an active member's own email address is accepted too: the request goes to that member, the deposit is credited to the organization account that asked |
| `addressTag` | string | no | The address (aka account) tag or memo |
| `amount` | string | no | The amount to deposit |
| `name` | string | no | The display label of this address in the Address Book of the UI (200 characters max). When sent it replaces the label the address already has; left out, the existing label is kept |
| `code` | string | no | 2FA Code - If 2FA for API deposits / withdrawals is enabled on the account |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `msg` | string |  |
| `success` | boolean |  |
| `id` | string | The exchange deposit id |
| `depositCompletionLink` | string | A page the user must open to complete the deposit, when the network's provider needs one (ETRANSFER: the Interac e-Transfer request the user approves at their bank). Absent on every other network. |

```json
{
  "msg": "<string>",
  "success": true,
  "id": "<string>",
  "depositCompletionLink": "<string>"
}
```
