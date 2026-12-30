# Write a plugin

A plugin can add traits and generators. This one lists the operations of each service.

```typescript
// plugins/list.ts
import { definePlugin } from "@aspec-lang/aspec-build";
import { Codegen, CodeWriter, ServiceClosure, type CodegenContext, type PluginSchema } from "@aspec-lang/aspec-codegen";

interface Options extends Record<string, unknown> {
  readonly output: string;
}

class ListCodegen extends Codegen<Options> {
  static override readonly id = "list";
  static override readonly schema: PluginSchema = {
    output: { type: "string", default: "operations.txt" },
  };

  override generate(ctx: CodegenContext<Options>): void {
    const writer = new CodeWriter();
    for (const service of ctx.services) {
      for (const op of ServiceClosure.fromService(service, ctx.session).operations) {
        writer.writeLine(`${service.id.name}.${op.id.name}`);
      }
    }
    ctx.emitArtifact(ctx.options.output, writer.toString());
  }
}

export default definePlugin({ id: "list-plugin", codegens: [ListCodegen] });
```

```yaml
dependencies:
  - "./plugins/list.ts"
plugins:
  list: {}
```

To add traits, give `preludeFiles` (`.aspec` files) and, for custom checks, `traits` (classes that extend `Trait`).

If your format cannot express something, throw an error. Never drop it silently.
