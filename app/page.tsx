import Link from "next/link";
import Console from "@/components/Console";
import Explorer from "@/components/Explorer";
import Copy from "@/components/Copy";
import Clip from "@/components/Clip";
import Replay from "@/components/Replay";
import Stage from "@/components/Stage";
import { APP, GITHUB } from "@/lib/content";

const RUNTIME = `${GITHUB}/capsoryn`;
const BLOB = `${RUNTIME}/blob/main`;

const SCENES: { scene: string; title: string; text: string; cmd: string[] }[] = [
  {
    scene: "kill",
    title: "Kill it. It comes back.",
    text: "Every step ends in a checkpoint. Cut the power mid-step and the half-finished part is rolled back and run again. Nothing before it is lost.",
    cmd: ["kill -9 <pid>", "capsoryn resume demo"],
  },
  {
    scene: "switch",
    title: "Change the model. Keep the work.",
    text: "The task, the files and the conversation stay where they are. The next call simply goes to a different model.",
    cmd: ["capsoryn switch demo --model gigachat/GigaChat-2-Pro", "capsoryn resume demo"],
  },
  {
    scene: "move",
    title: "Move it like a file.",
    text: "Pack the whole agent into one file and carry on somewhere else. Every byte is checked on import, and export refuses anything that looks like a key.",
    cmd: ["capsoryn export demo -o demo.capsule", "capsoryn import demo.capsule"],
  },
  {
    scene: "fork",
    title: "Fork it. Keep the winner.",
    text: "Start three models from exactly the same state. Compare what each one did, then adopt the branch that passed.",
    cmd: ["capsoryn fork demo --from cp-0003 --models a,b,c --run", "capsoryn compare demo", "capsoryn promote demo demo.b2"],
  },
  {
    scene: "prove",
    title: "Prove nothing was edited.",
    text: "Each event is hash-linked to the one before it, so changing any of them breaks the chain. Put the root on Robinhood Chain and even a rewritten log is caught.",
    cmd: ["capsoryn verify demo", "capsoryn anchor demo --network rh-mainnet"],
  },
];

const MEASURED: { n: string; what: string; note: string; link: [string, string] }[] = [
  {
    n: "98 of 98",
    what: "crashed runs recovered",
    note: "We killed 100 runs at random moments in the Docker sandbox. Two had already finished; the rest resumed, completed and verified.",
    link: ["Crash trials", `${BLOB}/bench/results/2026-12-17-recovery-docker/trials.csv`],
  },
  {
    n: "7 of 10",
    what: "coding tasks passed after a mid-task handover",
    note: "From GigaChat-2-Max to GigaChat-2-Pro after two steps. Alone, Max passed 6 and Pro 4. One run each, so the differences may be chance.",
    link: ["Switch bench", "/docs/bench/"],
  },
  {
    n: "42 s",
    what: "for every quickstart command, install included",
    note: "Pasted in order into a fresh container.",
    link: ["Quickstart", "/docs/quickstart/"],
  },
  {
    n: "24,609 gas",
    what: "for one receipt on Robinhood Chain mainnet",
    note: "About 0.0000005 ETH.",
    link: ["Transaction", "https://robinhoodchain.blockscout.com/tx/0x3ece930983d8590086db2ce37687c91a28627e5f85452826af1dfca18955f5d7"],
  },
];

const TALLIES: [string, number][] = [["Max, then Pro", 7], ["Max alone", 6], ["Pro alone", 4]];

const QUICK = `git clone ${RUNTIME}
cd capsoryn
python3 -m venv .venv && . .venv/bin/activate
pip install .
capsoryn new demo \\
  --task examples/add-feature/task.json \\
  --script examples/add-feature/fake-script.json
capsoryn run demo
capsoryn verify demo`;

const API = `curl http://127.0.0.1:7777/api/capsules \\
  -H 'Content-Type: application/json' \\
  -d '{"name": "fix-dates",
       "goal": "Add a function that parses ISO dates, with tests.",
       "acceptance": "python -m unittest",
       "model": "gigachat/GigaChat-2-Max"}'

curl http://127.0.0.1:7777/api/capsules/fix-dates/run \\
  -H 'Content-Type: application/json' -d '{}'

curl -N http://127.0.0.1:7777/api/capsules/fix-dates/stream`;

export default function Home() {
  return (
    <>
      <Stage>
        <section className="hero" data-scene="run" data-slot="hero">
          <div className="wrap hero-in">
            <div className="hero-text">
              <h1>Intelligence without a fixed runtime.</h1>
              <p className="lede">
                Capsoryn preserves an AI agent&rsquo;s working state in a portable execution container. Checkpoint its
                progress, switch models, migrate between machines and resume without starting over.
              </p>
              <p className="cta">
                <Link className="btn primary" href="/docs/quickstart/">
                  Run your first agent
                </Link>
                <a className="btn" href={APP}>
                  Try it in your browser
                </a>
              </p>
            </div>
            <Console />
          </div>
        </section>

        {SCENES.map((s) => (
          <section className="scene" data-scene={s.scene} key={s.scene}>
            <div className="wrap">
              <div className="scene-text">
                <h2>
                  {s.title.split(/(?<=\.) /).map((line) => (
                    <span key={line}>{line} </span>
                  ))}
                </h2>
                <p>{s.text}</p>
                <pre className="panel">
                  <code>
                    {s.cmd.map((line) => (
                      <span className="cmd-line" key={line}>{line}</span>
                    ))}
                  </code>
                </pre>
              </div>
            </div>
          </section>
        ))}
      </Stage>

      <section className="band" aria-labelledby="replay">
        <div className="wrap">
          <div className="band-head">
            <h2 id="replay">Watch one model finish what another started</h2>
            <p>
              This is a recording, not a mock-up. GigaChat-2-Max wrote the code, then GigaChat-2-Pro took over the same
              capsule, ran the tests and finished. Recorded 18 December 2026, with the long waits shortened.
            </p>
          </div>
          <Replay />
        </div>
      </section>

      <section className="band plate" aria-labelledby="dashboard">
        <div className="wrap">
          <div className="band-head">
            <h2 id="dashboard">See a crash, then the comeback</h2>
            <p>
              The <a href={`${GITHUB}/capsoryn-web`}>dashboard</a> runs on your own computer and follows your agents live, or{" "}
              <a href={APP}>use it online</a>: sign in with your email or wallet and run a few small agents a day on GigaChat.
              Here a run is killed mid-step, then resumed from its last checkpoint. It&rsquo;s the real dashboard with the
              scripted test model; only the timing is edited.
            </p>
          </div>
          <Clip src="/dashboard" poster="/dashboard.webp"
            label="Screen recording of the dashboard: an agent is running, is killed, shows as interrupted, then resumes and passes its check." />
        </div>
      </section>

      <section className="band" aria-labelledby="folder">
        <div className="wrap">
          <div className="band-head">
            <h2 id="folder">The whole agent is a folder</h2>
            <p>
              Nothing lives in a process, a vendor&rsquo;s session or a database. Copy it, back it up, open any file below. The format is an <Link href="/spec/">open spec</Link>, so other runtimes can resume a
              capsule too.
            </p>
          </div>
          <Explorer />
        </div>
      </section>

      <section className="band" aria-labelledby="api">
        <div className="wrap split">
          <div className="band-head">
            <h2 id="api">Run agents from your own code</h2>
            <p>
              <code>capsoryn serve</code> starts an API on your computer. Create an agent, start it and follow every step
              live, then pause, fork or verify it, from any language.
            </p>
            <p>
              <Link className="btn" href="/docs/api/">Read the API guide</Link>
            </p>
          </div>
          <div className="code-card framed">
            <div className="bar">
              <span className="name"><i className="sq on" />API</span>
              <span className="state">On your computer</span>
              <Copy text={API} />
            </div>
            <pre>
              <code>{API}</code>
            </pre>
          </div>
        </div>
      </section>

      <section className="band plate" aria-labelledby="measured">
        <div className="wrap">
          <div className="band-head">
            <h2 id="measured">Measured, including the misses</h2>
            <p>
              Run on 17 and 18 December 2026. The raw data is in the repository, and the{" "}
              <Link href="/docs/smoke/">full report</Link> lists what failed.
            </p>
          </div>
          <dl className="measured">
            {MEASURED.map((m) => (
              <div key={m.n}>
                <dt>
                  <strong>{m.n}</strong> {m.what}
                </dt>
                {m.n === "98 of 98" && (
                  <dd className="trials" role="img" aria-label="100 trials: 98 recovered, 2 had already finished">
                    {Array.from({ length: 100 }, (_, i) => <i key={i} className={i < 98 ? "on" : ""} />)}
                  </dd>
                )}
                {m.n === "7 of 10" && (
                  <dd className="tallies">
                    {TALLIES.map(([name, n]) => (
                      <div key={name}>
                        <span>{name}</span>
                        <span className="cells" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} className={i < n ? "on" : ""} />)}</span>
                        <b>{n}</b>
                      </div>
                    ))}
                  </dd>
                )}
                <dd>
                  {m.note} <a href={m.link[1]}>{m.link[0]}</a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band" aria-labelledby="limits">
        <div className="wrap split">
          <div className="band-head">
            <h2 id="limits">What it doesn&rsquo;t do</h2>
            <p>
              Read <Link href="/docs/limits/">all the limits</Link> and the{" "}
              <Link href="/docs/security/">security model</Link> before you rely on it.
            </p>
          </div>
          <ul className="limits">
            <li>
              <strong>Switching moves the work, not the mind.</strong> The next model reads everything the last one did,
              then makes its own choices.
            </li>
            <li>
              <strong>A receipt proves the record, not the result.</strong> It shows the log wasn&rsquo;t changed, not
              that the agent&rsquo;s code is right.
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

      <section className="start" aria-labelledby="try">
        <div className="wrap split">
          <div>
            <h2 id="try">Start one now. No API key.</h2>
            <p>
              The first run uses a scripted model: free, and the same every time. You need Python 3.11 or newer, git and
              Docker.
            </p>
          </div>
          <div className="code-card">
            <div className="bar">
              <span className="name"><i className="sq on" />Terminal</span>
              <span className="state">Quickstart</span>
              <Copy text={QUICK} />
            </div>
            <pre>
              <code>{QUICK}</code>
            </pre>
          </div>
        </div>
      </section>
    </>
  );
}
