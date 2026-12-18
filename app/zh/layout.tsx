import type { Metadata } from "next";
import Chrome from "@/components/Chrome";

const title = "Capsoryn：智能，不受运行时束缚";
const description =
  "开源的可迁移 AI 智能体运行时。每一步都有检查点，崩溃后能继续，可以换机器，可以中途更换模型，并能在链上证明记录。";

export const metadata: Metadata = {
  title: { default: title, template: "%s | Capsoryn" },
  description,
  openGraph: { title, description, type: "website", url: "/zh/", locale: "zh_CN", images: "/opengraph-image.png" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Chrome lang="zh">{children}</Chrome>;
}
