# Order book ticker

> Best price/qty on the order book for a symbol or symbols.

`GET https://api.blocpal.com/api/v3/ticker/bookTicker`

Also at `/api/v1/ticker/bookTicker`, its older address.

**Weight:**
1 for a single symbol; **2** when the symbol parameter is omitted

## Query parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | string | no |  |

* If the symbol is not sent, bookTickers for all symbols will be returned in an array.

## Response

OR

### Example 1

```javascript
{
  "symbol": "LTCBTC",
  "bidPrice": "4.00000000",
  "bidQty": "431.00000000",
  "askPrice": "4.00000200",
  "askQty": "9.00000000"
}
```

### Example 2

```javascript
[
  {
    "symbol": "LTCBTC",
    "bidPrice": "4.00000000",
    "bidQty": "431.00000000",
    "askPrice": "4.00000200",
    "askQty": "9.00000000"
  },
  {
    "symbol": "ETHBTC",
    "bidPrice": "0.07946700",
    "bidQty": "9.00000000",
    "askPrice": "100000.00000000",
    "askQty": "1000.00000000"
  }
]
```
