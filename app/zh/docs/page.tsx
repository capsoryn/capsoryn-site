import type { Metadata } from "next";
import Link from "next/link";
import DocShell from "@/components/DocShell";
import { GITHUB, docNav } from "@/lib/content";

export const metadata: Metadata = {
  title: "文档",
  alternates: { languages: { en: "/docs/", "zh-CN": "/zh/docs/" } },
};

const BLURB: Record<string, string> = {
  quickstart: "大约一分钟运行第一个智能体，不需要 API 密钥。",
  api: "在你自己的电脑上，用自己的程序创建、运行和跟踪智能体。",
  architecture: "胶囊是什么，运行时发生了什么。",
  limits: "Capsoryn 做不到的事。",
  security: "沙箱、密钥扫描和托管模式能防住什么，防不住什么。",
  chain: "把检查点的日志根哈希写到 Robinhood Chain 上，并核对它。",
  bench: "重现恢复和换模型的测试数据。",
  smoke: "最近一次完整检查，附崩溃试验的原始数据。",
  demo: "一口气跑完七步演示。",
};

export default function DocsHome() {
  return (
    <DocShell current="" title="文档" html="" toc={[]} source={`${GITHUB}/capsoryn/tree/main/docs/zh`} lang="zh">
      <p>第一次来？从快速上手开始，不需要 API 密钥。标有“英文”的页面还没有翻译。</p>
      <dl className="doc-list">
        {docNav("zh").map((d) => (
          <div key={d.slug}>
            <dt>
              <Link href={d.href}>{d.title}</Link>{d.english && <small> 英文</small>}
            </dt>
            <dd>{BLURB[d.slug] ?? ""}</dd>
          </div>
        ))}
        <div>
          <dt>
            <Link href="/spec/">胶囊规范</Link><small> 英文</small>
          </dt>
          <dd>文件格式，供想编写其他运行时或工具的人参考。</dd>
        </div>
      </dl>
    </DocShell>
  );
}
