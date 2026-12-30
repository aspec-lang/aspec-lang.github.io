# Troubleshooting

| Problem | Fix |
|---|---|
| `Unknown trait` | add the `use`, and the package in `dependencies` |
| `Unknown generator` | the package of that generator is missing from `dependencies` |
| `Plugin … not found` | install it: `bun add -d <name>` |
| `must define a "version" property` | every service needs `version: "…"` |
| `HTTP_PATH_MEMBER_NOT_REQUIRED` | add `@required` to the `@httpPath` member |
| `MISSING_PROTOBUF_FIELD_NUMBER` | add `@field(number: N)` |
| No new output file | the build failed: read the first error |
| Editor does not see a new plugin | run **Aspec: Restart Language Server** |
