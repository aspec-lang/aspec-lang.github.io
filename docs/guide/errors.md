# Errors

An error is a structure with `@error`. An operation lists the errors it can return.

```aspec
@error(category: "notFound", code: "USER_NOT_FOUND")
structure UserNotFound {
    @required
    userId: Uuid
}

operation GetUser {
    errors: [UserNotFound]
}
```

`category` says what kind of failure it is. `code` is a stable name your clients can test. Never rename it.

| category | HTTP status |
|---|---|
| `invalidArgument`, `failedPrecondition`, `outOfRange` | 400 |
| `unauthenticated` | 401 |
| `permissionDenied` | 403 |
| `notFound` | 404 |
| `alreadyExists`, `aborted` | 409 |
| `resourceExhausted` | 429 |
| `cancelled` | 499 |
| `unknown`, `internal`, `dataLoss` | 500 |
| `unimplemented` | 501 |
| `unavailable` | 503 |
| `deadlineExceeded` | 504 |

Use `@httpError(410)` from `aspec.http` to choose another status. Use `@retryable` when the client may try again.
