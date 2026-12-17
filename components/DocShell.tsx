import Link from "next/link";
import { docNav } from "@/lib/content";

/** Docs layout: page list, the page, and its sections on wide screens. */
export default function DocShell({
  current,
  title,
  html,
  toc,
  source,
  children,
}: {
  current: string;
  title: string;
  html: string;
  toc: { id: string; text: string }[];
  source: string;
  children?: React.ReactNode;
}) {
  const nav = docNav();
  return (
    <div className="wrap docs">
      <nav className="doc-nav" aria-label="Docs">
        <Link href="/docs/" aria-current={current === "" ? "page" : undefined}>
          Overview
        </Link>
        {nav.map((d) => (
          <Link key={d.slug} href={`/docs/${d.slug}/`} aria-current={current === d.slug ? "page" : undefined}>
            {d.title}
          </Link>
        ))}
        <Link href="/spec/" aria-current={current === "spec" ? "page" : undefined}>
          Capsule spec
        </Link>
      </nav>
      <article className="prose">
        <h1>{title}</h1>
        {html && <div dangerouslySetInnerHTML={{ __html: html }} />}
        {children}
        <p className="edit">
          <a href={source}>Edit this page on GitHub</a>
        </p>
      </article>
      {toc.length > 2 && (
        <nav className="toc" aria-label="On this page">
          <p>On this page</p>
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
