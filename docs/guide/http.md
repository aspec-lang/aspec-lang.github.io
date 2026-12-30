# REST with HTTP

Add `@aspec-lang/plugin-http` to `dependencies`, then import each trait you use.

```aspec
$edition: "2026"
namespace shop.users

use aspec.http#basePath
use aspec.http#http
use aspec.http#httpPath
use aspec.http#httpQuery
use aspec.http#httpHeader

structure User {
    @required
    id: Uuid

    @required
    name: String
}

@http(method: "get", path: "/users/{userId}")
operation GetUser {
    input := {
        @required
        @httpPath
        userId: Uuid

        @httpQuery
        verbose: Boolean

        @httpHeader(name: "X-Trace-Id")
        traceId: String
    }
    output: User
}

@http(method: "post", path: "/users", code: 201)
operation CreateUser {
    input := {
        @required
        name: String
    }
    output: User
}

@basePath("/v1")
service UserService {
    version: "2026-01-01"
    operations: [GetUser, CreateUser]
}
```

## Where does each input go?

| Member has | Goes to |
|---|---|
| `@httpPath` | the `{placeholder}` of the path. Must be `@required` |
| `@httpQuery` | the query string |
| `@httpHeader` | a header |
| `@httpBody` | it is the whole body |
| nothing, with `get`, `head`, `delete` | the query string |
| nothing, with other methods | the body |

On outputs you can use `@httpHeader`, `@httpBody` and `@httpStatus`.

## Generate OpenAPI

```yaml
dependencies:
  - "@aspec-lang/plugin-http"
  - "@aspec-lang/plugin-openapi"
plugins:
  aspec-openapi:
    version: "3.1.0"      # or "3.0.3"
    output: "openapi.json"
    title: "Shop API"
    serverUrl: "https://api.example.com"
```

One file per service:

```yaml
plugins:
  aspec-openapi:
    services:
      PublicService: "openapi.public.json"
      AdminService: "openapi.admin.json"
```
