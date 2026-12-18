// Fails when a Chinese page has drifted from its English one: a missing page, heading, table row, command,
// code term, number or link. It can't judge the wording.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const pairs = readdirSync("content/docs").filter((f) => f.endsWith(".md") && f !== "README.md")
  .map((f) => [join("content/docs", f), join("content/docs/zh", f)]).concat([["content/spec.md", "content/spec.zh.md"]]);

const read = (file) => {
  const text = readFileSync(file, "utf8");
  const fences = text.match(/^```\w*\n[\s\S]*?^```/gm) ?? [];
  const prose = fences.reduce((s, f) => s.replace(f, ""), text);
  const bare = prose.replace(/`[^`\n]+`/g, " ").replace(/\]\([^)]*\)/g, "]");
  return {
    headings: (prose.match(/^#+ /gm) ?? []).map((h) => h.trim()).join(" "),
    rows: (prose.match(/^\|/gm) ?? []).length,
    bullets: (prose.match(/^ {0,2}- /gm) ?? []).length,
    // commands without their comments; untagged blocks are drawings, whose labels are translated
    commands: fences.filter((f) => /^```\w/.test(f)).map((f) => f.replace(/\s+# .*$/gm, "")).join("\n"),
    terms: new Set(prose.match(/`[^`\n]+`/g) ?? []),
    links: new Set([...prose.matchAll(/\]\((https?:[^)]+)\)/g)].map((m) => m[1].replace("/blob/main/SPEC.md", "").replace("/?lang=zh", ""))),
    numbers: new Set(bare.match(/\d[\d.,]*\d|\d{2,}/g) ?? []),
  };
};

let bad = 0;
const say = (file, what) => { bad++; console.log(`${file}: ${what}`); };
for (const [en, zh] of pairs) {
  if (!existsSync(zh)) { say(zh, "missing"); continue; }
  const a = read(en), b = read(zh);
  for (const k of ["headings", "rows", "commands", "bullets"]) if (a[k] !== b[k]) say(zh, `${k} differ${typeof a[k] === "number" ? `: ${a[k]} in English, ${b[k]} here` : ""}`);
  for (const k of ["terms", "links", "numbers"]) {
    const lost = [...a[k]].filter((x) => !b[k].has(x));
    if (lost.length) say(zh, `${k} missing: ${lost.join("  ")}`);
  }
}
console.log(`${pairs.length} pages compared, ${bad} differences`);
process.exit(bad ? 1 : 0);
