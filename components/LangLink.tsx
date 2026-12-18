"use client";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/lang";

/** The same page in the other language, or its home page when there is none. */
export default function LangLink({ lang }: { lang: Lang }) {
  const path = (usePathname() ?? "/").replace(/\/?$/, "/");
  const to = lang === "zh" ? path.replace(/^\/zh\//, "/") : /^\/($|docs\/|spec\/)/.test(path) ? `/zh${path}` : "/zh/";
  // a plain link: the whole document changes language
  return (
    <a className="lang" aria-label={lang === "en" ? "中文" : "English"} href={to} hrefLang={lang === "en" ? "zh-CN" : "en"} lang={lang === "en" ? "zh-CN" : "en"}>
      {lang === "en" ? "中文" : "EN"}
    </a>
  );
}
