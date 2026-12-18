import type { Metadata } from "next";
import DocShell from "@/components/DocShell";
import { GITHUB, getSpec } from "@/lib/content";

export const metadata: Metadata = {
  title: "胶囊规范",
  alternates: { languages: { en: "/spec/", "zh-CN": "/zh/spec/" } },
};

export default function SpecPage() {
  return <DocShell current="spec" {...getSpec("zh")} source={`${GITHUB}/capsule-spec/blob/main/SPEC.zh.md`} lang="zh" />;
}
