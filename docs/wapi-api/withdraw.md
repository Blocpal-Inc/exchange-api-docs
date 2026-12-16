# Withdraw (wapi)

> Submit a withdraw request.

`POST https://api.blocpal.com/wapi/v3/withdraw.html`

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
| `network` | string | no |  |
| `asset` | string | no |  |
| `address` | string | no |  |
| `addressTag` | string | no | Secondary address identifier for coins like XRP,XMR etc. |
| `amount` | number | no |  |
| `name` | string | no | Description of the address |
| `code` | string | no | Two factor auth code (Yubikey, Google Auth, or SMS) if API WITHDRAWAL is enabled for 2FA in UI |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `msg` | string |  |
| `success` | boolean |  |
| `id` | string |  |

```javascript
{
    "msg": "success",
    "success": true,
    "id":"7213fea8e94b4a5593d507237e5a555b"
}
```
