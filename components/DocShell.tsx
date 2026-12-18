import Link from "next/link";
import { docNav } from "@/lib/content";
import { home, type Lang } from "@/lib/lang";

/** Docs layout: page list, the page, and its sections on wide screens. */
export default function DocShell({
  current,
  title,
  html,
  toc,
  source,
  children,
  lang = "en",
}: {
  current: string;
  title: string;
  html: string;
  toc: { id: string; text: string }[];
  source: string;
  children?: React.ReactNode;
  lang?: Lang;
}) {
  const zh = lang === "zh";
  const nav = docNav(lang);
  return (
    <div className="wrap docs">
      <nav className="doc-nav" aria-label={zh ? "文档" : "Docs"}>
        <Link href={`${home(lang)}docs/`} aria-current={current === "" ? "page" : undefined}>
          {zh ? "概览" : "Overview"}
        </Link>
        {nav.map((d) => (
          <Link key={d.slug} href={d.href} aria-current={current === d.slug ? "page" : undefined}>
            {d.title}{d.english && <small> 英文</small>}
          </Link>
        ))}
        <Link href="/spec/" aria-current={current === "spec" ? "page" : undefined}>
          {zh ? <>胶囊规范<small> 英文</small></> : "Capsule spec"}
        </Link>
      </nav>
      <article className="prose">
        <h1>{title}</h1>
        {html && <div dangerouslySetInnerHTML={{ __html: html }} />}
        {children}
        <p className="edit">
          <a href={source}>{zh ? "在 GitHub 上编辑此页" : "Edit this page on GitHub"}</a>
        </p>
      </article>
      {toc.length > 2 && (
        <nav className="toc" aria-label={zh ? "本页内容" : "On this page"}>
          <p>{zh ? "本页内容" : "On this page"}</p>
          {toc.map((t) => (
            <a key={t.id} href={`#${t.id}`}>
              {t.text}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}
