# RPC and Protobuf

```aspec
$edition: "2026"
namespace shop.catalog

use aspec.rpc#rpc

structure Product {
    @required
    @field(number: 1)
    id: Uuid

    @required
    @field(number: 2)
    title: String
}

@rpc
operation GetProduct {
    input := {
        @required
        @field(number: 1)
        id: Uuid
    }
    output: Product
}

@rpc
service CatalogService {
    version: "2026-01-01"
    operations: [GetProduct]
}
```

## Rules

- Mark the **service** with `@rpc`.
- Every member of every message needs `@field(number: N)`, **including errors and inline inputs**. Enum values too.
- Never reuse a number. When you remove a member, write `@reserved(numbers: [3], names: ["oldName"])` on the structure.
- `@streaming` on a member makes a stream.

## Configure

```yaml
dependencies:
  - "@aspec-lang/plugin-rpc"
  - "@aspec-lang/aspec-plugin-protobuf"
plugins:
  aspec-protobuf:
    output: "catalog.proto"
```

| Option | Values |
|---|---|
| `syntax` | `proto3` (default), `proto2`, `edition-2023`, `edition-2024` |
| `validation` | `none` (default), `protovalidate` |
| `output` | file name |
| `service`, `services` | choose services. Required if there are several |
| `goPackage`, `javaPackage`, `javaMultipleFiles` | file options |

With `protovalidate`, add `buf.build/bufbuild/protovalidate` to the `deps` of your `buf.yaml`.

Custom options on messages and services are not supported yet.
