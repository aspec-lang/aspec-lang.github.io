# Configure and build

## aspec.build.yaml

| Field | Meaning |
|---|---|
| `edition` | language version, `"2026"` |
| `sources` | the only folders and files that are read |
| `dependencies` | packages that add traits or generators |
| `plugins` | options of each generator, by its id |

## Commands

| Command | Effect |
|---|---|
| `aspec init` | creates a new project |
| `aspec validate` | checks the model, writes nothing |
| `aspec build` | checks, then generates |
| `aspec build --watch` | rebuilds on every change |

`--project <dir>` selects the project, `--out-dir <dir>` the output folder.
