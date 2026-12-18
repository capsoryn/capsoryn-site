import Link from "next/link";
import Console from "@/components/Console";
import Explorer from "@/components/Explorer";
import Copy from "@/components/Copy";
import Clip from "@/components/Clip";
import Replay from "@/components/Replay";
import Stage from "@/components/Stage";
import { APP } from "@/lib/content";
import { RUNTIME, type HomeText } from "@/lib/home";
import { home, type Lang } from "@/lib/lang";

// tasks passed out of ten, in the order of `measured.tallies`
const TALLIES = [7, 6, 4];

const QUICK = `git clone ${RUNTIME}
cd capsoryn
python3 -m venv .venv && . .venv/bin/activate
pip install .
capsoryn new demo \\
  --task examples/add-feature/task.json \\
  --script examples/add-feature/fake-script.json
capsoryn run demo
capsoryn verify demo`;

const api = (goal: string) => `curl http://127.0.0.1:7777/api/capsules \\
  -H 'Content-Type: application/json' \\
  -d '{"name": "fix-dates",
       "goal": "${goal}",
       "acceptance": "python -m unittest",
       "model": "gigachat/GigaChat-2-Max"}'

curl http://127.0.0.1:7777/api/capsules/fix-dates/run \\
  -H 'Content-Type: application/json' -d '{}'

curl -N http://127.0.0.1:7777/api/capsules/fix-dates/stream`;

export default function Home({ lang, t }: { lang: Lang; t: HomeText }) {
  const at = home(lang);
  const example = api(t.api.goal);
  return (
    <>
      <Stage>
        <section className="hero" data-scene="run" data-slot="hero">
          <div className="wrap hero-in">
            <div className="hero-text">
              <h1>{t.h1.length > 1 ? t.h1.map((line) => <span key={line}>{line}</span>) : t.h1[0]}</h1>
              <p className="lede">
                {t.lede}
              </p>
              <p className="cta">
                <Link className="btn primary" href={`${at}docs/quickstart/`}>
                  {t.run}
                </Link>
                <a className="btn" href={lang === "zh" ? `${APP}/?lang=zh` : APP}>
                  {t.tryIt}
                </a>
              </p>
            </div>
            <Console lang={lang} />
          </div>
        </section>

        {t.scenes.map((s) => (
          <section className="scene" data-scene={s.scene} key={s.scene}>
            <div className="wrap">
              <div className="scene-text">
                <h2>
                  {s.title.split(/(?<=\.) |(?<=。)(?=.)/).map((line) => (
                    <span key={line}>{line}{lang === "en" && " "}</span>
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
            <h2 id="replay">{t.replay.title}</h2>
            <p>{t.replay.text}</p>
          </div>
          <Replay lang={lang} />
        </div>
      </section>

      <section className="band plate" aria-labelledby="dashboard">
        <div className="wrap">
          <div className="band-head">
            <h2 id="dashboard">{t.dashboard.title}</h2>
            <p>{t.dashboard.text}</p>
          </div>
          <Clip src="/agent-run" poster="/agent-run.webp"
            label={t.dashboard.label} lang={lang} />
        </div>
      </section>

      <section className="band" aria-labelledby="folder">
        <div className="wrap">
          <div className="band-head">
            <h2 id="folder">{t.folder.title}</h2>
            <p>{t.folder.text}</p>
          </div>
          <Explorer lang={lang} />
        </div>
      </section>

      <section className="band" aria-labelledby="api">
        <div className="wrap split">
          <div className="band-head">
            <h2 id="api">{t.api.title}</h2>
            <p>{t.api.text}</p>
            <p>
              <Link className="btn" href={`${at}docs/api/`}>{t.api.guide}</Link>
            </p>
          </div>
          <div className="code-card framed">
            <div className="bar">
              <span className="name"><i className="sq on" />API</span>
              <span className="state">{t.api.where}</span>
              <Copy text={example} lang={lang} />
            </div>
            <pre>
              <code>{example}</code>
            </pre>
          </div>
        </div>
      </section>

      <section className="band plate" aria-labelledby="measured">
        <div className="wrap">
          <div className="band-head">
            <h2 id="measured">{t.measured.title}</h2>
            <p>{t.measured.text}</p>
          </div>
          <dl className="measured">
            {t.measured.items.map((m) => (
              <div key={m.n}>
                <dt>
                  <strong>{m.n}</strong> {m.what}
                </dt>
                {m.chart === "trials" && (
                  <dd className="trials" role="img" aria-label={t.measured.trials}>
                    {Array.from({ length: 100 }, (_, i) => <i key={i} className={i < 98 ? "on" : ""} />)}
                  </dd>
                )}
                {m.chart === "tallies" && (
                  <dd className="tallies">
                    {t.measured.tallies.map((name, k) => [name, TALLIES[k]] as const).map(([name, n]) => (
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
            <h2 id="limits">{t.limits.title}</h2>
            <p>{t.limits.text}</p>
          </div>
          <ul className="limits">
            {t.limits.items.map(([what, why]) => (
              <li key={what}>
                <strong>{what}</strong>{lang === "en" && " "}{why}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="start" aria-labelledby="try">
        <div className="wrap split">
          <div>
            <h2 id="try">{t.start.title}</h2>
            <p>{t.start.text}</p>
          </div>
          <div className="code-card">
            <div className="bar">
              <span className="name"><i className="sq on" />{t.start.terminal}</span>
              <span className="state">{t.start.quickstart}</span>
              <Copy text={QUICK} lang={lang} />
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
