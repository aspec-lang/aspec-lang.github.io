---
layout: home
hero:
  name: Aspec
  text: Describe your API once.
  tagline: One model for your data, rules and operations. Add HTTP or RPC on top without rewriting it.
  image: { src: /logo.svg, alt: Aspec }
  actions:
    - { theme: brand, text: Get started, link: /guide/getting-started }
    - { theme: alt, text: Read the language, link: /guide/language }
features:
  - { title: Meaning first, details: "The core says what things are: required, idempotent, sensitive. No protocol inside." }
  - { title: Bindings you opt into, details: "HTTP and RPC are plugins. Using one never changes what your model means." }
  - { title: Errors while you type, details: "The VS Code extension validates, completes and jumps to definitions." }
---

## One operation, two protocols

```aspec
use aspec.http#http
use aspec.rpc#rpc

@http(method: "post", path: "/orders", code: 201)
@rpc(name: "CreateOrder")
operation CreateOrder {}
```
