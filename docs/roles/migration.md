# Coming from another tool

There is no automatic importer: you rewrite the contract.

| OpenAPI | Protobuf | Aspec |
|---|---|---|
| schema object | `message` | `structure` |
| `oneOf` | `oneof` | `union` |
| array | `repeated` | `list` |
| `additionalProperties` | `map<K,V>` | `map` |
| `enum` | `enum` | `enum` |
| path + method | `rpc` | `operation` + `@http` or `@rpc` |
| tag or document | `service` | `service` |
| field number | `= 1` | `@field(number: 1)` |

Coming from **Smithy**: the ideas are close (shapes, traits, operations), but the syntax and the trait names differ, and no Java is needed.

Start with one operation, build, compare the output with your old file, then continue.
