# The language

## Files and names

A file starts with an edition and a namespace. A shape's full name is `namespace#Name`. Import a shape or a trait from another namespace with `use`.

```aspec
$edition: "2026"
namespace shop.orders

use shop.catalog#Product
```

## Shapes

| Keyword | What it is |
|---|---|
| `structure` | named fields |
| `union` | exactly one of several fields |
| `list`, `map` | collections |
| `enum` | a fixed set of values |
| `operation` | an action with `input`, `output`, `errors` |
| `service` | a versioned group of operations |

Simple types such as `String`, `Integer`, `Boolean`, `Timestamp` and `Uuid` are always available.

## Traits

A trait adds information to what follows it.

```aspec
structure Product {
    @required
    id: Uuid

    @length(max: 80)
    title: String
}
```

## Errors

```aspec
@error(category: "notFound", code: "PRODUCT_NOT_FOUND")
structure ProductNotFound {
    @required
    productId: Uuid
}

operation GetProduct {
    errors: [ProductNotFound]
}
```

`category` says what kind of failure it is. Each protocol derives its own status from it.
