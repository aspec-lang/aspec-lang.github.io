# Getting started

Aspec is a language for writing down what your API does. From that description, tools generate files such as an OpenAPI document.

You need [Bun](https://bun.sh).

## 1. Create a project

```bash
mkdir my-api && cd my-api
bun init -y
bun add -d @aspec-lang/aspec-cli @aspec-lang/plugin-http @aspec-lang/plugin-openapi
bunx aspec init
```

`init` creates `aspec.build.yaml` (the settings) and `models/main.aspec` (your API).

## 2. Describe an operation

Replace `models/main.aspec` with:

```aspec
$edition: "2026"
namespace com.example.users

use aspec.http#http
use aspec.http#httpPath

structure User {
    @required
    id: Uuid

    @required
    @length(min: 2, max: 100)
    name: String
}

@http(method: "get", path: "/users/{userId}")
operation GetUser {
    input := {
        @required
        @httpPath
        userId: Uuid
    }
    output: User
}

service UserService {
    version: "2026-01-01"
    operations: [GetUser]
}
```

## 3. Choose what to generate

```yaml
# aspec.build.yaml
edition: "2026"
sources:
  - models
dependencies:
  - "@aspec-lang/plugin-http"
  - "@aspec-lang/plugin-openapi"
plugins:
  aspec-openapi:
    output: "openapi.json"
```

## 4. Build

```bash
bunx aspec validate
bunx aspec build
```

The results are in `build/aspec/`.
