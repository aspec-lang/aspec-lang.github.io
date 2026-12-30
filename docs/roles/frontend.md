# Frontend developers

You do not need to write Aspec to use it.

1. Ask the backend team for `openapi.json`, or run `bunx aspec build` in their project.
2. Generate TypeScript types with a tool that reads OpenAPI:

```bash
bunx openapi-typescript build/aspec/openapi.json -o src/api.d.ts
```

To read the contract: operations say what you can call, `input` what you send, `output` what you receive, `errors` what to handle.

Aspec does not have its own TypeScript generator yet.
