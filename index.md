# Introduction

> Official documentation for the BlocPalX APIs and streams.

Trade on BlocPalX from your own software. BlocPalX implements the Binance API for trading and the Nomics API for market data, so the tools you already use should connect with little or no change.

- [REST API](/docs/rest-api): Market data, orders and your account.
- [Web socket streams](/docs/web-socket-streams): Live trades, candles, tickers and order books.
- [User data streams](/docs/user-data-stream): Balance and order updates for your account, as they happen.
- [Wallet API (WAPI)](/docs/wapi-api): Withdrawals, deposits and deposit addresses.

## What’s supported

- Streams, endpoints, parameters and payloads described in these docs are **official** and **supported**.
- Anything else is **not supported**: use it at your own risk and with no guarantees.
- We announce changes and downtime for the API and streams in our [Discord](https://discord.gg/tvcTwPT9Bt) server.

## API clients and examples

- [Java client](https://gitlab.com/txquick/blocpalx-api-java-client)

## Credit to Binance and Nomics

BlocPalX has roots in TxQuick and BTC Trading Corp code, so it already had a robust API of its own. We chose well-known APIs instead, so integration is quick and straightforward with existing tools: the Binance API for trading and the Nomics API for basic market data. Credit goes where it is due: thank you, [Nomics](https://nomics.com/) and [Binance](https://binance.com), for your contributions to the cryptocurrency community.

Our implementation should be compatible. If you find a part that isn’t, tell us on [Discord](https://discord.gg/tvcTwPT9Bt).
