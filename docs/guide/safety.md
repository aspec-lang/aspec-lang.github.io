# Safety

## What Aspec checks

`aspec validate` rejects, among others, unknown references, a trait on the wrong kind of shape, traits that contradict each other, and invalid values such as a `@length` with `min` above `max`.

## What stays your job

- **Sensitive data.** `@sensitive` marks a field. Your server still has to keep it out of logs.
- **Security.** `@auth` describes who may call. Your server must enforce it.
- **Plugins are code.** A dependency runs on your machine when you build or open the project. Only add ones you trust.

## Changing an API safely

Give members a stable `@field(number: 1)` and list removed ones in `@reserved`, so a number or name is never reused.

In CI, run `aspec validate` on every pull request.
