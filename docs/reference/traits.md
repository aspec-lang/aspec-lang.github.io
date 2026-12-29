# Traits

## Core (no import needed)

| Trait | Use |
|---|---|
| `@required`, `@nullable`, `@default` | presence of a value |
| `@length`, `@range`, `@pattern`, `@precision` | limits on a value |
| `@identifier`, `@references` | identity and links |
| `@documentation`, `@tags`, `@deprecated` | documentation and lifecycle |
| `@readonly`, `@idempotent`, `@paginated` | behaviour of an operation |
| `@error`, `@retryable` | failures |
| `@authSchemes`, `@auth`, `@public`, `@sensitive` | security |
| `@field`, `@reserved` | compatibility over time |
| `@event`, `@publishes`, `@subscribe` | events |

## HTTP (`aspec.http`)

`@http`, `@basePath`, `@httpPath`, `@httpQuery`, `@httpHeader`, `@httpBody`, `@httpStatus`, `@httpError`.

## RPC (`aspec.rpc`)

`@rpc` exposes an operation or a service as remote procedures.
