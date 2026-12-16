# All asset configurations

> Get the settings of every asset, such as its networks, its fees and whether it trades.

`GET https://api.blocpal.com/bapi/v1/allAssetConfigs`

## Response

| Name | Type | Description |
| --- | --- | --- |
| `assetId` | integer<int32> |  |
| `ticker` | string |  |
| `dweTicker` | string |  |
| `fiatCurrency` | boolean |  |
| `type` | string |  |
| `globalTicker` | string |  |
| `defaultNetwork` | string |  |
| `name` | string |  |
| `active` | boolean |  |
| `hidden` | boolean |  |
| `publicTrading` | boolean |  |
| `optionsTrading` | boolean |  |
| `quoteAsset` | boolean |  |
| `makerFee` | number |  |
| `takerFee` | number |  |
| `display` | object |  |
| `display.assetLogoImgUrl` | string |  |
| `display.tileBackgroundImgUrl` | string |  |
| `display.tileContentHtml` | string |  |
| `display.descriptionHtml` | string |  |
| `display.displayPriority` | integer<int32> |  |
| `display.title` | string |  |
| `display.subTitle` | string |  |
| `display.investmentRaised` | string |  |
| `display.investmentTarget` | string |  |
| `display.investmentStartTime` | integer<int64> |  |
| `display.investmentEndTime` | integer<int64> |  |
| `display.featured` | boolean |  |
| `networkConfigs` | object[] |  |
| `networkConfigs.networkId` | integer<int32> |  |
| `networkConfigs.contractAddress` | string |  |
| `networkConfigs.contractDecimals` | integer<int32> |  |
| `networkConfigs.assetNetworkFee` | number |  |
| `networkConfigs.withdrawalFeePercentage` | number |  |
| `networkConfigs.withdrawalFeeFixed` | number |  |
| `networkConfigs.assetMinWithdrawal` | number |  |
| `networkConfigs.assetMinDeposit` | number |  |
| `networkConfigs.network` | string |  |
| `networkConfigs.active` | boolean |  |
| `networkConfigs.hidden` | boolean |  |
| `news` | object[] |  |
| `news.title` | string |  |
| `news.link` | string |  |
| `news.pubDate` | string |  |
| `news.description` | string |  |

```json
[
  {
    "assetId": 0,
    "ticker": "<string>",
    "dweTicker": "<string>",
    "fiatCurrency": true,
    "type": "<string>",
    "globalTicker": "<string>",
    "defaultNetwork": "<string>",
    "name": "<string>",
    "active": true,
    "hidden": true,
    "publicTrading": true,
    "optionsTrading": true,
    "quoteAsset": true,
    "makerFee": 0,
    "takerFee": 0,
    "display": {
      "assetLogoImgUrl": "<string>",
      "tileBackgroundImgUrl": "<string>",
      "tileContentHtml": "<string>",
      "descriptionHtml": "<string>",
      "displayPriority": 0,
      "title": "<string>",
      "subTitle": "<string>",
      "investmentRaised": "<string>",
      "investmentTarget": "<string>",
      "investmentStartTime": 0,
      "investmentEndTime": 0,
      "featured": true
    },
    "networkConfigs": [
      {
        "networkId": 0,
        "contractAddress": "<string>",
        "contractDecimals": 0,
        "assetNetworkFee": 0,
        "withdrawalFeePercentage": 0,
        "withdrawalFeeFixed": 0,
        "assetMinWithdrawal": 0,
        "assetMinDeposit": 0,
        "network": "<string>",
        "active": true,
        "hidden": true
      }
    ],
    "news": [
      {
        "title": "<string>",
        "link": "<string>",
        "pubDate": "<string>",
        "description": "<string>"
      }
    ]
  }
]
```
