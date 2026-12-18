import Link from "next/link";
import LangLink from "@/components/LangLink";
import { APP, GITHUB, X_URL } from "@/lib/content";
import { home, type Lang } from "@/lib/lang";

const TEXT = {
  en: {
    skip: "Skip to content", site: "Site", docs: "Docs", spec: "Spec", open: "Open app", footer: "Footer",
    about: "Capsoryn is open source under the Apache 2.0 license. The capsule format is an open spec that any runtime can implement.",
    app: "App", quickstart: "Quickstart", capsuleSpec: "Capsule spec", security: "Security",
  },
  zh: {
    skip: "跳到正文", site: "网站", docs: "文档", spec: "规范", open: "打开应用", footer: "页脚",
    about: "Capsoryn 是开源软件，采用 Apache 2.0 许可证。胶囊格式是一份开放规范，任何运行时都可以实现。",
    app: "应用", quickstart: "快速上手", capsuleSpec: "胶囊规范", security: "安全",
  },
};

function Mark() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" className="mark">
          <path d="M12.00 0.50 17.43 3.63 7.47 9.38 2.04 6.25z" fill="#8b837a" />
          <path d="M2.04 17.75 12.00 23.50 12.00 17.23 7.47 14.62 7.47 9.38 2.04 6.25z" fill="#57504a" />
          <path d="M12.00 23.50 21.96 17.75 21.96 11.48 12.00 17.23z" fill="#36312d" />
          <path d="M17.98 3.95 21.96 6.25 12.00 12.00 8.02 9.70z" fill="#ffb37f" />
          <path d="M8.02 14.30 12.00 16.60 12.00 12.00 8.02 9.70z" fill="#ff6b1a" />
          <path d="M12.00 16.60 21.96 10.85 21.96 6.25 12.00 12.00z" fill="#c4480a" />
        </svg>
  );
}

/** Header, page and footer in one language. */
export default function Chrome({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = TEXT[lang];
  const at = home(lang);
  const app = lang === "zh" ? `${APP}/?lang=zh` : APP;
  return (
    <div lang={lang === "zh" ? "zh-CN" : "en"}>
      <a className="skip" href="#main">{t.skip}</a>
      <header className="top">
        <div className="wrap top-in">
          <Link href={at} className="brand">
            <Mark />
            <span>Capsoryn</span>
          </Link>
          <nav aria-label={t.site}>
            <Link href={`${at}docs/`}>{t.docs}</Link>
            <Link href={`${at}spec/`} className="wide-only">{t.spec}</Link>
            <a href={`${GITHUB}/capsoryn`}>GitHub</a>
            <LangLink lang={lang} />
            <a className="btn small" href={app}>{t.open}</a>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="foot">
        <div className="wrap foot-in">
          <p>{t.about}</p>
          <nav aria-label={t.footer}>
            <a href={app}>{t.app}</a>
            <Link href={`${at}docs/quickstart/`}>{t.quickstart}</Link>
            <Link href={`${at}docs/`}>{t.docs}</Link>
            <Link href={`${at}docs/api/`}>API</Link>
            <Link href={`${at}spec/`}>{t.capsuleSpec}</Link>
            <Link href={`${at}docs/security/`}>{t.security}</Link>
            <a href={`${GITHUB}`}>GitHub</a>
            <a href={X_URL} aria-label={lang === "zh" ? "X 上的 Capsoryn" : "Capsoryn on X"}>X</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
