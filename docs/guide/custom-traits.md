# Your own traits

Declare a shape with `@trait`, then use it.

```aspec
@trait(selector: "operation")
structure owner {
    @required
    team: String
}

@owner(team: "payments")
operation Refund {}
```

`selector` limits where it applies: `"operation"`, `"structure"`, `"structure > member"`, `":is(service, operation)"`.

A simple trait takes one value:

```aspec
@trait
string runbook

@runbook("https://example.com/refunds")
operation CancelRefund {}
```

Your traits appear in `aspec.model.json`. To act on them, [write a plugin](/roles/plugins).
