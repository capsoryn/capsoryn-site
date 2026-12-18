import Link from "next/link";
import Copy from "@/components/Copy";
import HeroStrand from "@/components/HeroStrand";
import { GITHUB } from "@/lib/content";

const RUNTIME = `${GITHUB}/capsoryn`;
const BLOB = `${RUNTIME}/blob/main`;

const FOLDER: [string, string][] = [
  ["manifest.json", "Name, model, status, and which checkpoint is current"],
  ["task.json", "The goal, the command that decides success, and the budget"],
  ["state/transcript.jsonl", "The whole conversation, in a format no provider owns"],
  ["events.jsonl", "Every model call and tool call, each hash-linked to the one before"],
  ["checkpoints/", "One per step: a commit, the transcript length and a log root"],
  ["workspace/", "The agent's files, and the only folder its sandbox can see"],
  ["workspace.git/", "The files' history, kept where the sandbox can't reach it"],
  ["receipts/", "Transactions that put log roots on Robinhood Chain"],
];

const STEPS: { title: string; cmd: string[]; text: string }[] = [
  {
    title: "Create a capsule",
    cmd: ["capsoryn new demo --task task.json \\", "    --model anthropic/claude-sonnet-5-5"],
    text: "A task, a command that decides success, and an empty workspace, all in one folder.",
  },
  {
    title: "Run it",
    cmd: ["capsoryn run demo"],
    text: "The agent works in a Docker sandbox with no network. Each step ends in a checkpoint.",
  },
  {
    title: "Kill it",
    cmd: ["kill -9 <pid>", "capsoryn resume demo"],
    text: "The half-finished step is rolled back and runs again. Nothing before it is lost.",
  },
  {
    title: "Switch models",
    cmd: ["capsoryn switch demo --model openai/gpt-5"],
    text: "Same task, same files, same conversation. The next call goes to a different provider.",
  },
  {
    title: "Move it to another machine",
    cmd: ["capsoryn export demo -o demo.capsule", "capsoryn import demo.capsule"],
    text: "One file. Every byte is checked on import, and export refuses anything that looks like a key.",
  },
  {
    title: "Fork it",
    cmd: ["capsoryn fork demo --from cp-0003 --models a,b,c --run", "capsoryn compare demo", "capsoryn promote demo demo.b2"],
    text: "Three models start from the same state at once. Compare what they did, keep the one that passed.",
  },
  {
    title: "Prove it",
    cmd: ["capsoryn verify demo", "capsoryn anchor demo --network rh-mainnet"],
    text: "Changing any event breaks verification. With the root on-chain, even a rewritten, re-hashed log fails.",
  },
];

const MEASURED: { what: string; result: string; link?: [string, string] }[] = [
  {
    what: "kill -9 at a random moment, 100 times, Docker sandbox",
    result: "98 of 98 interrupted runs recovered, finished and verified (2 finished before the kill)",
    link: ["trials.csv", `${BLOB}/bench/results/2026-12-17-recovery-docker/trials.csv`],
  },
  {
    what: "The smoke checklist on a fresh machine",
    result: "37 of 37 checks pass",
    link: ["report", "/docs/smoke/"],
  },
  {
    what: "Every quickstart command, pasted into a fresh container",
    result: "42 seconds, install included",
    link: ["quickstart", "/docs/quickstart/"],
  },
  {
    what: "One receipt on Robinhood Chain mainnet",
    result: "24,609 gas, about 0.0000005 ETH",
    link: ["transaction", "https://robinhoodchain.blockscout.com/tx/0x3ece930983d8590086db2ce37687c91a28627e5f85452826af1dfca18955f5d7"],
  },
  {
    what: "Ten small coding tasks, handed from GigaChat-2-Max to GigaChat-2-Pro after two steps",
    result: "7 of 10 passed. Alone, Max passed 6 and Pro 4. One run each, so the differences may be chance.",
    link: ["bench", "/docs/bench/"],
  },
];

const QUICK = `git clone ${RUNTIME}
cd capsoryn
python3 -m venv .venv && . .venv/bin/activate
pip install .
capsoryn new demo \\
  --task examples/add-feature/task.json \\
  --script examples/add-feature/fake-script.json
capsoryn run demo
capsoryn verify demo`;

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Intelligence without a fixed runtime.</h1>
          <p className="lede">
            Capsoryn keeps an AI agent&rsquo;s entire working state in one folder: the task, the conversation, the files
            and a log nobody can quietly edit. Crash it, move it to another machine or hand it to another model, and the
            work carries on from the last step.
          </p>
          <p className="cta">
            <Link className="btn primary" href="/docs/quickstart/">
              Read the quickstart
            </Link>
            <a className="btn" href={RUNTIME}>
              Source on GitHub
            </a>
          </p>
        </div>
        <div className="wrap wide">
          <HeroStrand />
        </div>
        <div className="wrap">
          <p className="strand-caption">
            One capsule&rsquo;s history, from the demo below.<span className="narrow-only"> Scroll sideways to see all of it.</span>
          </p>
        </div>
      </section>

      <section className="band" aria-labelledby="folder">
        <div className="wrap split">
          <div>
            <h2 id="folder">A capsule is a folder</h2>
            <p>
              Nothing about the agent lives in a process, a vendor&rsquo;s session or a database. If you have the folder,
              you have the agent: copy it, back it up, read it with <code>cat</code>.
            </p>
            <p>
              The format is an <Link href="/spec/">open spec</Link>, so other runtimes can resume a capsule too.
            </p>
          </div>
          <dl className="folder">
            {FOLDER.map(([path, what]) => (
              <div key={path}>
                <dt>
                  <code>{path}</code>
                </dt>
                <dd>{what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band" aria-labelledby="demo">
        <div className="wrap">
          <h2 id="demo">The demo, in seven commands</h2>
          <p className="section-lede">
            Each step is a real command. <Link href="/docs/demo/">The demo script</Link> runs all seven in one take,
            with free scripted models for a rehearsal or with real ones.
          </p>
          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.title}>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <pre>
                  <code>{s.cmd.map((c) => (c.startsWith(" ") ? c : `$ ${c}`)).join("\n")}</code>
                </pre>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band" aria-labelledby="measured">
        <div className="wrap">
          <h2 id="measured">What we measured</h2>
          <p className="section-lede">Run on 17 and 18 December 2026. The raw data is in the repository.</p>
          <div className="table-wrap">
            <table className="measured">
              <thead>
                <tr>
                  <th scope="col">Test</th>
                  <th scope="col">Result</th>
                  <th scope="col">Data</th>
                </tr>
              </thead>
              <tbody>
                {MEASURED.map((m) => (
                  <tr key={m.what}>
                    <td data-h="Test">{m.what}</td>
                    <td data-h="Result">{m.result}</td>
                    <td data-h="Data">{m.link && <a href={m.link[1]}>{m.link[0]}</a>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="limits">
        <div className="wrap split">
          <div>
            <h2 id="limits">What it doesn&rsquo;t do</h2>
            <p>
              The short version. <Link href="/docs/limits/">All the limits</Link> and the{" "}
              <Link href="/docs/security/">security model</Link> are in the docs.
            </p>
          </div>
          <ul className="limits">
            <li>
              <strong>Switching moves the work, not the mind.</strong> Model B reads everything model A did, then makes
              its own choices.
            </li>
            <li>
              <strong>A receipt proves the record, not the result.</strong> It shows the log wasn&rsquo;t changed, not that
              the agent&rsquo;s code is right.
            </li>
            <li>
              <strong>A crash costs one step.</strong> The step in progress runs again, and its model call is paid for
              twice.
            </li>
            <li>
              <strong>The sandbox has no network.</strong> Packages a task needs must already be in the image.
            </li>
          </ul>
        </div>
      </section>

      <section className="band last" aria-labelledby="try">
        <div className="wrap split">
          <div>
            <h2 id="try">Try it without an API key</h2>
            <p>
              The first run uses a scripted model: free, and the same every time. You need Python 3.11 or newer, git and
              Docker.
            </p>
          </div>
          <div className="code-card">
            <Copy text={QUICK} />
            <pre>
              <code>{QUICK}</code>
            </pre>
          </div>
        </div>
      </section>
    </>
  );
}
