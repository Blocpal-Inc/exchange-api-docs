# Exchange information

> Current exchange trading rules and symbol information.

`GET https://api.blocpal.com/api/v3/exchangeInfo`

Also at `/api/v1/exchangeInfo`, its older address.

**Weight:**
1

## Response

| Name | Type | Description |
| --- | --- | --- |
| `timezone` | string |  |
| `serverTime` | integer<int64> |  |
| `rateLimits` | object[] |  |
| `rateLimits.rateLimitType` | enum<string> | One of: `NONE`, `REQUEST_WEIGHT`, `ORDERS`, `RAW_REQUESTS`. |
| `rateLimits.interval` | enum<string> | One of: `SECOND`, `MINUTE`, `HOUR`, `DAY`. |
| `rateLimits.intervalNum` | integer<int32> |  |
| `rateLimits.limit` | integer<int64> |  |
| `exchangeFilters` | object[] |  |
| `exchangeFilters.filterType` | enum<string> | One of: `PRICE_FILTER`, `LOT_SIZE`, `MIN_NOTIONAL`, `MAX_NUM_ORDERS`, `MAX_ALGO_ORDERS`, `MAX_NUM_ALGO_ORDERS`, `ICEBERG_PARTS`, `PERCENT_PRICE`, `MARKET_LOT_SIZE`, `MAX_NUM_ICEBERG_ORDERS`, `EXCHANGE_MAX_NUM_ORDERS`, `EXCHANGE_MAX_NUM_ALGO_ORDERS`. |
| `symbols` | object[] |  |
| `symbols.symbol` | string |  |
| `symbols.status` | string |  |
| `symbols.baseAsset` | string |  |
| `symbols.baseAssetPrecision` | integer<int32> |  |
| `symbols.quoteAsset` | string |  |
| `symbols.quotePrecision` | integer<int32> |  |
| `symbols.orderTypes` | enum<string>[] |  |
| `symbols.extendedOrderTypes` | enum<string>[] |  |
| `symbols.icebergAllowed` | boolean |  |
| `symbols.ocoAllowed` | boolean |  |
| `symbols.quoteOrderQtyMarketAllowed` | boolean |  |
| `symbols.filters` | object[] |  |
| `symbols.filters.filterType` | enum<string> | One of: `PRICE_FILTER`, `LOT_SIZE`, `MIN_NOTIONAL`, `MAX_NUM_ORDERS`, `MAX_ALGO_ORDERS`, `MAX_NUM_ALGO_ORDERS`, `ICEBERG_PARTS`, `PERCENT_PRICE`, `MARKET_LOT_SIZE`, `MAX_NUM_ICEBERG_ORDERS`, `EXCHANGE_MAX_NUM_ORDERS`, `EXCHANGE_MAX_NUM_ALGO_ORDERS`. |
| `symbols.spotTradingAllowed` | boolean |  |
| `symbols.marginTradingAllowed` | boolean |  |

```javascript
{
  "timezone": "UTC",
  "serverTime": 1565246363776,
  "rateLimits": [
    {
      //These are defined in the `ENUM definitions` section under `Rate Limiters (rateLimitType)`.
      //All limits are optional
    }
  ],
  "exchangeFilters": [
    //These are the defined filters in the `Filters` section.
    //All filters are optional.
  ],
  "symbols": [
    {
      "symbol": "ETHBTC",
      "status": "TRADING",
      "baseAsset": "ETH",
      "baseAssetPrecision": 8,
      "quoteAsset": "BTC",
      "quotePrecision": 8,
      "orderTypes": [
        "LIMIT",
        "LIMIT_MAKER",
        "MARKET",
        "STOP_LOSS",
        "STOP_LOSS_LIMIT",
        "TAKE_PROFIT",
        "TAKE_PROFIT_LIMIT"
      ],
      "icebergAllowed": true,
      "ocoAllowed": true,
      "isSpotTradingAllowed": true,
      "isMarginTradingAllowed": false,
      "filters": [
        //These are defined in the Filters section.
        //All filters are optional
      ]
    }
  ]
}
```
