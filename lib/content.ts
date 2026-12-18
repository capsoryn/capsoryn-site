import { readFileSync, readdirSync } from "node:fs";
import { join, posix } from "node:path";
import { home, type Lang } from "./lang";
import { Marked, Renderer, type Tokens } from "marked";

const CONTENT = join(process.cwd(), "content");
export const APP = "https://app.capsoryn.xyz";
export const GITHUB = "https://github.com/capsoryn";
export const X_URL = "https://x.com/capsoryn";

/** Docs in reading order; the index page (README.md) is the docs home. */
export const DOC_ORDER = ["quickstart", "api", "architecture", "limits", "security", "chain", "bench", "smoke", "demo"];

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}

/**
 * Rewrites links written for GitHub into site links: `quickstart.md` → /docs/quickstart/,
 * anything else relative → the file on GitHub, the spec repo → /spec/.
 */
function rewrite(href: string, repo: string, dir: string, docsLinks: boolean) {
  if (/^(https?:|mailto:)/.test(href)) {
    return href.replace(/^https:\/\/github\.com\/capsoryn\/capsule-spec\/?$/, dir === "docs/zh" ? "/zh/spec/" : "/spec/");
  }
  if (href.startsWith("#")) return href;
  const [path, hash] = href.split("#");
  const full = posix.normalize(posix.join(dir, path));
  if (docsLinks && full.startsWith("docs/") && full.endsWith(".md")) {
    const zh = full.startsWith("docs/zh/");
    const slug = full.slice(zh ? 8 : 5, -3);
    return `${zh ? "/zh" : ""}/docs/${slug === "README" ? "" : `${slug}/`}` + (hash ? `#${hash}` : "");
  }
  const kind = path.endsWith("/") ? "tree" : "blob";
  return `${GITHUB}/${repo}/${kind}/main/${full}` + (hash ? `#${hash}` : "");
}

function render(md: string, repo: string, dir: string, docsLinks: boolean) {
  const toc: { id: string; text: string }[] = [];
  const base = new Renderer();
  const marked: Marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const html = this.parser.parseInline(tokens);
        const id = slugify(html);
        if (depth === 2) toc.push({ id, text: html.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&") });
        return `<h${depth} id="${id}">${html}</h${depth}>\n`;
      },
      link({ href, title, tokens }: Tokens.Link) {
        const url = rewrite(href, repo, dir, docsLinks);
        const ext = /^https?:/.test(url) ? ' rel="noopener"' : "";
        return `<a href="${url}"${title ? ` title="${title}"` : ""}${ext}>${this.parser.parseInline(tokens)}</a>`;
      },
      table(token: Tokens.Table): string {
        // wide tables scroll on their own instead of stretching the page
        base.parser = this.parser;
        return `<div class="table-wrap">${base.table(token)}</div>`;
      },
    },
  });
  const body = md.replace(/^# .*\n/, ""); // the page renders the title itself
  const title = (md.match(/^# (.*)$/m)?.[1] ?? "").trim();
  return { title, html: marked.parse(body) as string, toc };
}

export function docSlugs() {
  return readdirSync(join(CONTENT, "docs"))
    .filter((f) => f.endsWith(".md") && f !== "README.md")
    .map((f) => f.slice(0, -3));
}

export function getDoc(slug: string, lang: Lang = "en") {
  const dir = lang === "zh" ? "docs/zh" : "docs";
  const md = readFileSync(join(CONTENT, dir, `${slug}.md`), "utf8");
  return render(md, "capsoryn", dir, true);
}

export function getSpec(lang: Lang = "en") {
  return render(readFileSync(join(CONTENT, lang === "zh" ? "spec.zh.md" : "spec.md"), "utf8"), "capsule-spec", "", false);
}

/** The docs in reading order. Every page exists in both languages; a missing translation fails the build. */
export function docNav(lang: Lang = "en") {
  const all = docSlugs();
  const order = [...DOC_ORDER.filter((s) => all.includes(s)), ...all.filter((s) => !DOC_ORDER.includes(s))];
  return order.map((slug) => ({ slug, title: getDoc(slug, lang).title, href: `${home(lang)}docs/${slug}/` }));
}
