# Deposit address

> Get your deposit address for a coin.

`GET https://api.blocpal.com/sapi/v1/capital/deposit/address`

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
| `network` | string | no |  |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `address` | string |  |
| `tag` | string |  |
| `coin` | string |  |
| `url` | string |  |

```json
{
  "address": "<string>",
  "tag": "<string>",
  "coin": "<string>",
  "url": "<string>"
}
```
