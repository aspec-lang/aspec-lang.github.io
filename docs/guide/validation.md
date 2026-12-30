# Rules on data

```aspec
structure Signup {
    @required
    @length(min: 2, max: 80)
    name: String

    @required
    email: Email

    @range(min: 18, max: 120)
    age: Integer

    @pattern("^\\+[0-9]{8,15}$")
    phone: String

    @default("member")
    role: String
}

@uniqueItems
@length(max: 10)
list Tags {
    member: String
}
```

| Trait | Meaning |
|---|---|
| `@required` | must be present |
| `@nullable` | `null` is a valid value |
| `@default(x)` | value used when absent |
| `@length(min, max)` | size of text, list, map or bytes |
| `@range(min, max, exclusiveMin, exclusiveMax)` | numeric limits |
| `@pattern("regex")` | text must match |
| `@precision(digits, scale)` | size of a decimal |
| `@uniqueItems` | no duplicates in a list |

`@required` cannot be combined with `@nullable` or `@default`.

These rules describe the contract. **Your server must still enforce them**, itself or with a library generated or configured for it.
