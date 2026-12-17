import type { Metadata } from "next";
import DocShell from "@/components/DocShell";
import { GITHUB, docSlugs, getDoc } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return docSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: getDoc(slug).title };
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getDoc(slug);
  return <DocShell current={slug} {...doc} source={`${GITHUB}/capsoryn/blob/main/docs/${slug}.md`} />;
}
