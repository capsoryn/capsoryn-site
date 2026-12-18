import type { Metadata } from "next";
import Link from "next/link";
import DocShell from "@/components/DocShell";
import { GITHUB, docNav } from "@/lib/content";

export const metadata: Metadata = { title: "Docs" };

// One line per page. The index is built here rather than from docs/README.md, so it can't drift from the nav.
const BLURB: Record<string, string> = {
  quickstart: "Run your first agent in about a minute, with no API key.",
  api: "Create, run and follow agents from your own program, on your own computer.",
  architecture: "What a capsule is, and what happens during a run.",
  limits: "What Capsoryn does not do.",
  security: "What the sandbox, the secret scan and hosted mode protect against, and what they don't.",
  chain: "Publish a checkpoint's log root on Robinhood Chain, and check it.",
  bench: "Reproduce the recovery and model-switch numbers.",
  smoke: "The last full checklist pass, with the raw crash trials.",
  demo: "Run the seven-step demo in one take.",
};

export default function DocsHome() {
  return (
    <DocShell current="" title="Docs" html="" toc={[]} source={`${GITHUB}/capsoryn/tree/main/docs`}>
      <p>New here? Start with the quickstart; it needs no API key.</p>
      <dl className="doc-list">
        {docNav().map((d) => (
          <div key={d.slug}>
            <dt>
              <Link href={`/docs/${d.slug}/`}>{d.title}</Link>
            </dt>
            <dd>{BLURB[d.slug] ?? ""}</dd>
          </div>
        ))}
        <div>
          <dt>
            <Link href="/spec/">Capsule spec</Link>
          </dt>
          <dd>The file format, for anyone writing another runtime or tool.</dd>
        </div>
      </dl>
    </DocShell>
  );
}
