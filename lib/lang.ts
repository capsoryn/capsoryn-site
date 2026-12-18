export type Lang = "en" | "zh";

export const home = (lang: Lang) => (lang === "zh" ? "/zh/" : "/");
