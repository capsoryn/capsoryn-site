"use client";
import { usePathname } from "next/navigation";
import { ZH_DOCS, type Lang } from "@/lib/lang";

/** The same page in the other language, or that language's docs when the page isn't translated. */
export default function LangLink({ lang }: { lang: Lang }) {
  const path = (usePathname() ?? "/").replace(/\/?$/, "/");
  let to = path.replace(/^\/zh\//, "/");
  if (lang === "en") {
    const doc = path.match(/^\/docs\/([^/]+)\/$/)?.[1];
    to = path === "/" || path === "/docs/" || (doc && ZH_DOCS.includes(doc)) ? `/zh${path}` : /^\/(docs|spec)\//.test(path) ? "/zh/docs/" : "/zh/";
  }
  // a plain link: the whole document changes language
  return (
    <a className="lang" aria-label={lang === "en" ? "中文" : "English"} href={to} hrefLang={lang === "en" ? "zh-CN" : "en"} lang={lang === "en" ? "zh-CN" : "en"}>
      {lang === "en" ? "中文" : "EN"}
    </a>
  );
}
