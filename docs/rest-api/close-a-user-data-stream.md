# Close a user data stream

> Close out a user data stream.

`DELETE https://api.blocpal.com/api/v3/userDataStream`

Also at `/api/v1/userDataStream`, its older address.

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
