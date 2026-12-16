# Keep a user data stream alive

> Keepalive a user data stream to prevent a time out.

`PUT https://api.blocpal.com/api/v3/userDataStream`

Also at `/api/v1/userDataStream`, its older address.

Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.

**Weight:**
1

## Authorization

Security type `USER_STREAM`: send your API key ([how](/docs/authentication#endpoint-security-type)).

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `X-MBX-APIKEY` | string (header) | yes | Your API key. |

## Query parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `listenKey` | string | yes |  |

## Response

```javascript
{}
```
