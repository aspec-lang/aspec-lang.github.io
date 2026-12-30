# The language

## A file

The order matters:

```aspec
$edition: "2026"              // 1. language version
metadata owner = "team-shop"  // 2. optional notes about the model
namespace shop.orders         // 3. required
use shop.catalog#ProductId    // 4. imports
                              // 5. shapes and apply
```

Comments are `// line` or `/* block */`.

## Names

A shape's full name is `namespace#Name`. A member is `namespace#Name$member`. Inside the same namespace, `Name` is enough, even across files.

## Built-in types

No import needed.

| Type | Value |
|---|---|
| `String`, `Boolean` | text, true or false |
| `Integer`, `Long` | 32 and 64 bit whole numbers |
| `Float`, `Double` | floating point numbers |
| `Decimal` | exact number stored as text. Use it for money |
| `Timestamp`, `Date`, `Duration` | an instant, `2026-12-27`, `PT30S` |
| `Uuid`, `Email`, `Uri` | formatted text |
| `Blob`, `Document` | bytes, any JSON-like value |
| `StringList`, `StringMap` | ready-made collections |

## Your own shapes

```aspec
@pattern("^[A-Z]{3}-[0-9]+$")
string ProductCode

enum Status {
    DRAFT = "draft"
    ACTIVE = "active"
}

structure Product {
    @required
    id: Uuid

    @required
    code: ProductCode

    status: Status
}

list Products {
    member: Product
}

map Stock {
    key: String
    value: Integer
}

union Payment {
    card: String
    phone: String
}
```

A `union` holds exactly one of its members.

## Reuse a member

`Structure$member` takes the type and the traits of an existing member.

```aspec
structure ProductRef {
    id: Product$id
}
```

`id` is a `Uuid` and is `@required`, like the original. `@field` is copied too. A trait you write locally wins. Some traits describe one specific use and are not copied, such as `@httpPath` or `@identifier`.

## Operations and services

```aspec
operation GetProduct {
    input := {
        @required
        id: Uuid
    }
    output: Product
    errors: [ProductNotFound]
}

service CatalogService {
    version: "2026-01-01"
    operations: [GetProduct]
}
```

`input := { }` declares the structure in place. It is named `GetProductInput`. You can also write `input: MyStructure`.

## Add a trait from outside

```aspec
apply Product$code @documentation("Printed on the label")
```

## Visibility

`@private` shapes cannot be used from another namespace.
