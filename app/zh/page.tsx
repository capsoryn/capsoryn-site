import type { Metadata } from "next";
import Home from "@/components/Home";
import text from "@/lib/home.zh";

export const metadata: Metadata = { alternates: { languages: { en: "/", "zh-CN": "/zh/" } } };

export default function Page() {
  return <Home lang="zh" t={text} />;
}
