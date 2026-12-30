# Security

```aspec
@authSchemes([{ name: "bearerAuth", type: "bearer" }])
@auth({ schemes: ["bearerAuth"] })
service AccountService {
    version: "2026-01-01"
    operations: [Health, GetAccount]
}

@public
operation Health {}

@auth({ schemes: ["bearerAuth"], scopes: ["accounts:read"] })
operation GetAccount {}
```

Types: `bearer`, `basic`, `apiKey`, `oauth2`, `oidc`, `mutualTls`.

For `apiKey`, say where the key travels with `@httpApiKeys` from `aspec.http`:

```aspec
use aspec.http#httpApiKeys

@authSchemes([{ name: "key", type: "apiKey" }])
@httpApiKeys([{ scheme: "key", location: "header", parameter: "X-API-Key" }])
service PartnerService {
    version: "2026-01-01"
    operations: []
}
```

Mark secrets with `@sensitive`. `oauth2` flows and the `oidc` URL are left empty in the generated OpenAPI: complete them yourself.

Aspec **describes** security. Your server enforces it.
