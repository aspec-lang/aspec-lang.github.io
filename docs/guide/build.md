# Configure and build

## aspec.build.yaml

```yaml
edition: "2026"
sources:            # the only folders and files that are read
  - models
dependencies:       # packages or local plugin paths
  - "@aspec-lang/plugin-http"
  - "@aspec-lang/plugin-openapi"
plugins:            # options of each generator, by its id
  aspec-openapi:
    output: "openapi.json"
```

## Commands

| Command | Effect |
|---|---|
| `aspec init` | creates a project (`--force` overwrites) |
| `aspec validate` | checks the model |
| `aspec build` | checks, then generates |
| `aspec build --watch` | rebuilds on every change |
| `aspec fmt` | formats `.aspec` files |
| `aspec fmt --check` | fails if a file is not formatted |

| Option | Default | Effect |
|---|---|---|
| `-p, --project <dir>` | `.` | project folder |
| `-o, --out-dir <dir>` | `build/aspec` | output folder |
| `--clean` | off | empties the output folder first |

Run them with `bunx aspec …`.

## Editor

The VS Code extension gives errors as you type, completion, hover, go to definition and formatting. From the source repository:

```bash
cd editors/vscode
bun install
bun run package:test
```
