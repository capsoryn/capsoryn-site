// After `next build`: marks the exported pages under /zh/ as Chinese.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = join("out", "zh");
let n = 0;
for (const f of readdirSync(dir, { recursive: true })) {
  if (!String(f).endsWith(".html")) continue;
  const file = join(dir, String(f));
  const html = readFileSync(file, "utf8");
  if (!html.includes('<html lang="en"')) throw new Error(`${file}: no <html lang="en">`);
  writeFileSync(file, html.replace('<html lang="en"', '<html lang="zh-CN"'));
  n++;
}
console.log(`marked ${n} pages as Chinese`);
