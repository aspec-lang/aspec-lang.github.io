# Microservices

- Give each domain its own namespace: `shop.orders`, `shop.catalog`.
- Keep shared types in their own namespace and import them with `use`.
- Mark internal shapes `@private`.
- Publish facts with [events](/guide/events), link data with [composition](/guide/composition).

## Sharing contracts

`sources` accepts several folders, for example in a monorepo:

```yaml
sources:
  - ../shared/models
  - models
```

Installing contracts from a package without listing its path is not a documented feature yet.

## In CI

```bash
bun install --frozen-lockfile
bunx aspec fmt --check
bunx aspec validate
bunx aspec build
```

A dependency is code that runs on your machine. Only add ones you trust.
