// Copies the docs from the runtime repo and the spec from capsule-spec into content/.
// The site builds from content/ only, so CI needs neither repo.
//   pnpm sync                         (expects ../capsoryn and ../capsule-spec)
//   RUNTIME_DIR=… SPEC_DIR=… pnpm sync
import { cpSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const runtime = resolve(process.env.RUNTIME_DIR ?? "../capsoryn");
const spec = resolve(process.env.SPEC_DIR ?? "../capsule-spec");
const out = resolve("content");

rmSync(join(out, "docs"), { recursive: true, force: true });
mkdirSync(join(out, "docs"), { recursive: true });
for (const f of readdirSync(join(runtime, "docs")).filter((f) => f.endsWith(".md"))) {
  cpSync(join(runtime, "docs", f), join(out, "docs", f));
}
cpSync(join(runtime, "docs/zh"), join(out, "docs/zh"), { recursive: true });
cpSync(join(spec, "SPEC.md"), join(out, "spec.md"));
cpSync(join(spec, "SPEC.zh.md"), join(out, "spec.zh.md"));
console.log(`synced ${readdirSync(join(out, "docs"), { recursive: true }).filter((f) => String(f).endsWith(".md")).length} docs and the spec`);
