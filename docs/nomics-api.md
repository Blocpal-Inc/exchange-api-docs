---
title: Nomics exchange integration
description: Market data for aggregators at https://nomics-api.blocpal.com, following the Nomics exchange integration specification.
---

BlocPalX implements the Nomics exchange integration specification via base URL: https://nomics-api.blocpal.com/

The original Nomics document can be found at: https://github.com/nomics-crypto/nomics-platform/blob/master/doc/cryptocurrency-api-exchange-integration.md

The following section describes the API that an exchange must implement in order to integrate with the Nomics platform. From the root of your API, you must implement the following endpoints.

## What do I need to implement?

There are many endpoints in this spec, and not all of them are required. They are marked with one of the following:

- Required: This endpoint **must** be implemented in order for Nomics to integrate.
- Preferred: This endpoint is the simplest and provides the highest quality data to Nomics.
- Optional: While not required, this endpoint adds extra information or reduces load or latency.
- Discouraged: This endpoint is present for maximum compatibility, but Preferred endpoints should be implemented whenever possible.
