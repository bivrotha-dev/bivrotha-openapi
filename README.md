# @bivrotha/openapi

The Bivrotha OpenAPI documents of one dated contract, as a package: the management API, the edge API and both merged. Use them to generate a client, to diff two contracts offline or to feed a mock server.

```
npm i @bivrotha/openapi
```

```js
import { management, edge, merged, version } from "@bivrotha/openapi";
console.log(version, Object.keys(management.paths).length);
```

## One dated version

The package version is the contract date as `YYYY.M.D` (`2026.12.19` is the contract of 2026-12-19) and `info.version` of every document is that date as `YYYY-MM-DD`. The same date is the `API-Version` header of every response of both hosts. A request may send `API-Version: <date>` to assert the contract it was built against; it is never a switch for older behaviour (v1 only adds).

## The documents

| Export       | Same as                                                         | Holds                                       |
| ------------ | --------------------------------------------------------------- | ------------------------------------------- |
| `management` | `GET https://app.bivrotha.com/api/v1/openapi.json`              | the management API                          |
| `edge`       | `GET https://edge.bivrotha.com/v1/openapi.json`                 | the data plane                              |
| `merged`     | `GET https://app.bivrotha.com/api/v1/openapi.json?include=edge` | both, each edge operation naming its server |

Operator and provider routes (marked `x-internal`) are in none of them.

## Earlier contracts

Every release is kept for 24 months at `GET https://app.bivrotha.com/api/v1/openapi/<date>.json` and `GET https://edge.bivrotha.com/v1/openapi/<date>.json`. `GET https://app.bivrotha.com/api/v1/openapi/versions` lists them, and `GET https://app.bivrotha.com/api/v1/changelog/diff?from=<date>&to=<date>` says what changed between two of them, as data.

Licence: Apache-2.0.
