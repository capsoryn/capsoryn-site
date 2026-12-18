import Link from "next/link";
import Chrome from "@/components/Chrome";

export default function NotFound() {
  return (
    <Chrome lang="en">
    <section className="wrap notfound">
      <h1>There&rsquo;s no page here.</h1>
      <p>
        It may have moved. Try the <Link href="/docs/">docs</Link> or the <Link href="/">home page</Link>.
      </p>
      <p lang="zh-CN">
        这里没有页面。可以看看<Link href="/zh/docs/">中文文档</Link>，或回到<Link href="/zh/">中文首页</Link>。
      </p>
    </section>
    </Chrome>
  );
}
