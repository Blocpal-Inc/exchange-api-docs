# Start a user data stream

> Start a new user data stream.

`POST https://api.blocpal.com/api/v3/userDataStream`

Also at `/api/v1/userDataStream`, its older address.

Start a new user data stream. The stream will close after 60 minutes unless a keepalive is sent.

**Weight:**
1

## Authorization

Security type `USER_STREAM`: send your API key ([how](/docs/authentication#endpoint-security-type)).

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `X-MBX-APIKEY` | string (header) | yes | Your API key. |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `listenKey` | string |  |

```javascript
{
  "listenKey": "pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1"
}
```
