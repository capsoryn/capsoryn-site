import type { Metadata } from "next";
import Home from "@/components/Home";
import text from "@/lib/home.en";

export const metadata: Metadata = { alternates: { languages: { en: "/", "zh-CN": "/zh/" } } };

export default function Page() {
  return <Home lang="en" t={text} />;
}
