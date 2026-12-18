import type { Metadata } from "next";
import DocShell from "@/components/DocShell";
import { GITHUB, docSlugs, getDoc } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return docSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: getDoc(slug, "zh").title,
    alternates: { languages: { en: `/docs/${slug}/`, "zh-CN": `/zh/docs/${slug}/` } },
  };
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <DocShell current={slug} {...getDoc(slug, "zh")} source={`${GITHUB}/capsoryn/blob/main/docs/zh/${slug}.md`} lang="zh" />;
}
