# Order book

> Get the order book for a symbol.

`GET https://api.blocpal.com/api/v3/depth`

Also at `/api/v1/depth`, its older address.

**Weight:**
Adjusted based on the limit:

Limit | Weight
------------ | ------------
5, 10, 20, 50, 100 | 1
500 | 5
1000 | 10
5000| 50

## Query parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | string | yes |  |
| `limit` | integer<int32> | no | Default 100; max 5000. Valid limits:[5, 10, 20, 50, 100, 500, 1000, 5000] Default 100. |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `lastUpdateId` | integer<int64> |  |
| `bids` | string[][] |  |
| `asks` | string[][] |  |

```javascript
{
  "lastUpdateId": 1027024,
  "bids": [
    [
      "4.00000000",     // PRICE
      "431.00000000"    // QTY
    ]
  ],
  "asks": [
    [
      "4.00000200",
      "12.00000000"
    ]
  ]
}
```
