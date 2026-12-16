# Price ticker

> Latest price for a symbol or symbols.

`GET https://api.blocpal.com/api/v3/ticker/price`

Also at `/api/v1/ticker/price`, its older address.

**Weight:**
1 for a single symbol; **2** when the symbol parameter is omitted

## Query parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | string | no |  |

* If the symbol is not sent, prices for all symbols will be returned in an array.

## Response

OR

### Example 1

```javascript
{
  "symbol": "LTCBTC",
  "price": "4.00000200"
}
```

### Example 2

```javascript
[
  {
    "symbol": "LTCBTC",
    "price": "4.00000200"
  },
  {
    "symbol": "ETHBTC",
    "price": "0.07946600"
  }
]
```
