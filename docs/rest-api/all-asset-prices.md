# All asset prices

> Get the current US dollar price of every asset.

`GET https://api.blocpal.com/bapi/v1/allAssetPrices`

## Response

| Name | Type | Description |
| --- | --- | --- |
| `currency` | string |  |
| `price` | number |  |
| `circulating_supply` | number |  |

```json
[
  {
    "currency": "<string>",
    "price": 0,
    "circulating_supply": 0
  }
]
```
