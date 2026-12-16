# Current average price

> Current average price for a symbol.

`GET https://api.blocpal.com/api/v3/avgPrice`

Also at `/api/v1/avgPrice`, its older address.

**Weight:**
1

## Query parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | string | yes |  |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `mins` | integer<int32> |  |
| `price` | string |  |

```javascript
{
  "mins": 5,
  "price": "9.35751834"
}
```
