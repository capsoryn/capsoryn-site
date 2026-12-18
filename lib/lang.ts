export type Lang = "en" | "zh";

export const home = (lang: Lang) => (lang === "zh" ? "/zh/" : "/");

/** Docs that exist in Chinese (docs/zh/ in the runtime repo). The rest open in English. */
export const ZH_DOCS = ["quickstart", "api", "limits"];
