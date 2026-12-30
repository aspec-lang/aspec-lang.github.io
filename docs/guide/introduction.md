# What is Aspec?

An **API contract** is a written agreement: which actions exist, what you send, what you get back, and what can go wrong.

With Aspec you write that contract once, in `.aspec` files. Tools then generate other files from it.

```text
your .aspec files ──▶ aspec build ──▶ openapi.json      (REST)
                                  ├─▶ service.proto     (RPC)
                                  └─▶ aspec.model.json  (for your own tools)
```

Aspec does **not** run your server and does not write your business code.

## Five words to know

| Word | Meaning | Example |
|---|---|---|
| shape | anything you declare | `structure User` |
| trait | extra information, starts with `@` | `@required` |
| operation | one action | `GetUser` |
| service | a versioned group of operations | `UserService` |
| plugin | a package that adds traits or generators | `plugin-openapi` |

## Where to go next

| You are | Read |
|---|---|
| new to APIs | [Getting started](/guide/getting-started), then [the language](/guide/language) |
| a REST backend developer | [REST](/guide/http) |
| a gRPC developer | [RPC and Protobuf](/guide/rpc) |
| a frontend developer | [Frontend](/roles/frontend) |
| working with many services | [Microservices](/roles/microservices) |
| coming from OpenAPI or Protobuf | [Coming from another tool](/roles/migration) |
| writing a generator | [Write a plugin](/roles/plugins) |
