# Asset price

> Get one asset's current price in US dollars.

`GET https://api.blocpal.com/bapi/v1/assetPrice`

## Query parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `asset` | string | yes |  |

## Response

| Name | Type | Description |
| --- | --- | --- |
| `currency` | string |  |
| `price` | number |  |
| `circulating_supply` | number |  |

```json
{
  "currency": "<string>",
  "price": 0,
  "circulating_supply": 0
}
```
