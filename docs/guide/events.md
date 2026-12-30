# Events and behaviour

## Events

An event is a fact that happened.

```aspec
@event(name: "order.paid", version: 1, scope: "integration")
structure OrderPaid {
    @required
    @orderingKey
    orderId: Uuid
}

@publishes([OrderPaid])
operation PayOrder {}

@subscribe(event: OrderPaid)
operation SendReceipt {}
```

The name is lowercase words separated by dots. `scope` is `domain` (inside one team) or `integration` (default).

## Pagination

```aspec
@paginated(inputToken: "cursor", outputToken: "next", pageSize: "limit", items: "items")
operation ListUsers {
    input := {
        cursor: String
        limit: Integer
    }
    output := {
        next: String
        items: StringList
    }
}
```

## Other behaviour

| Trait | Meaning |
|---|---|
| `@readonly` | changes nothing |
| `@idempotent` | safe to repeat |
| `@timeout("PT30S")` | maximum duration |
| `@rateLimit(requests: 100, period: "PT1M")` | call limit |
| `@cacheable(ttl: "PT5M")` | response may be cached |

These traits are stored in `aspec.model.json`. Not every generator uses them.
