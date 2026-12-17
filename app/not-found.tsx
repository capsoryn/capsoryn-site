import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap notfound">
      <h1>There&rsquo;s no page here.</h1>
      <p>
        It may have moved. Try the <Link href="/docs/">docs</Link> or the <Link href="/">home page</Link>.
      </p>
    </section>
  );
}
