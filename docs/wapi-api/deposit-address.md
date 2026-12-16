# Deposit address (wapi)

> Fetch deposit address.

`GET https://api.blocpal.com/wapi/v3/depositAddress.html`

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
| `status` | boolean | no |  |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `address` | string |  |
| `addressTag` | string |  |
| `asset` | string |  |
| `success` | boolean |  |
| `msg` | string |  |

```javascript
{
    "address": "0x6915f16f8791d0a1cc2bf47c13a6b2a92000504b",
    "success": true,
    "addressTag": "1231212",
    "asset": "BNB"
}

```
