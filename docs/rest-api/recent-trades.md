# Recent trades

> Get recent trades (up to last 500).

`GET https://api.blocpal.com/api/v3/trades`

Also at `/api/v1/trades`, its older address.

**Weight:**
1

## Query parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | string | yes |  |
| `limit` | integer<int32> | no | Default 500; max 1000. Default 500. |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `id` | integer<int64> |  |
| `price` | string |  |
| `qty` | string |  |
| `time` | integer<int64> |  |
| `buyerMaker` | boolean |  |
| `bestMatch` | boolean |  |

```javascript
[
  {
    "id": 28457,
    "price": "4.00000100",
    "qty": "12.00000000",
    "quoteQty": "48.000012",
    "time": 1499865549590,
    "isBuyerMaker": true,
    "isBestMatch": true
  }
]
```
