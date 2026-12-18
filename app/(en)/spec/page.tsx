import type { Metadata } from "next";
import DocShell from "@/components/DocShell";
import { GITHUB, getSpec } from "@/lib/content";

export const metadata: Metadata = { title: "Agent Capsule spec" };

export default function SpecPage() {
  return <DocShell current="spec" {...getSpec()} source={`${GITHUB}/capsule-spec/blob/main/SPEC.md`} />;
}
