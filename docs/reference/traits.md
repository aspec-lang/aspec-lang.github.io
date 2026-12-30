# Traits

## Core (no import)

| Trait | Goes on | Use |
|---|---|---|
| `@trait`, `@private` | shapes | define a trait, hide a shape |
| `@documentation`, `@title`, `@tags`, `@externalDocs` | any | documentation |
| `@since`, `@deprecated`, `@unstable`, `@internal` | any | lifecycle |
| `@examples` | operation | sample calls |
| `@required`, `@nullable`, `@default` | member | presence |
| `@outputOnly`, `@inputOnly`, `@immutable` | member | who may set it |
| `@identifier`, `@unique`, `@references` | member | identity and links |
| `@entity` | structure | business object |
| `@length`, `@range`, `@pattern`, `@precision`, `@format` | values | limits |
| `@uniqueItems` | list | no duplicates |
| `@closed` | enum, union | no unknown values |
| `@sensitive`, `@mediaType`, `@timestampFormat` | values | handling |
| `@readonly`, `@idempotent`, `@paginated`, `@longRunning` | operation | behaviour |
| `@cacheable` | operation | caching |
| `@timeout`, `@rateLimit` | operation, service | limits |
| `@idempotencyKey`, `@streaming` | member | retries, streams |
| `@error`, `@retryable` | structure | failures |
| `@authSchemes` | service | schemes |
| `@auth`, `@public` | service or operation (`@public`: operation) | access |
| `@field`, `@reserved` | members, shapes | compatibility |
| `@event` | structure | event |
| `@orderingKey` | member | event order |
| `@publishes`, `@subscribe` | operation | events |

## `aspec.http`

`@http`, `@basePath`, `@httpApiKeys`, `@httpPath`, `@httpQuery`, `@httpHeader`, `@httpBody`, `@httpStatus`, `@httpError`

## `aspec.rpc`

`@rpc` on a service or operation.

## `aspec.composition`

`@lookup`, `@referencesEntity`, `@referencesBy`, `@expandable`, `@extensible`, `@enriches`
