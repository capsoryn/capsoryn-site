"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Lang } from "@/lib/lang";
import log from "@/lib/replay.json";

type Ev = { seq: number; t: number; clock: string; type: string; hash: string; text: string; meta?: string; cp?: string; model?: string; file?: string; body?: string };
const EVENTS = log as Ev[];
const END = EVENTS[EVENTS.length - 1].t + 1;
const HANDOVER = EVENTS.findIndex((e) => e.type === "model_switch");
const side = (i: number) => (i >= HANDOVER ? "b" : "a");

// the log's fixed phrases; commands, file names and numbers stay as recorded
const ZH: [RegExp, string][] = [
  [/^Capsule created$/, "胶囊已创建"],
  [/^Run started in the Docker sandbox$/, "在 Docker 沙箱中开始运行"],
  [/^(\S+) replied$/, "$1 已回复"],
  [/^([\d,]+) tokens in, ([\d,]+) out$/, "输入 $1 tokens，输出 $2"],
  [/^wrote (\d+) bytes to (\S+)$/, "已向 $2 写入 $1 字节"],
  [/^Run stopped after 2 steps$/, "运行 2 步后停止"],
  [/^capsoryn switch: (\S+) to (\S+)$/, "capsoryn switch：$1 换成 $2"],
  [/^exit code: 0, 3 tests ok$/, "退出码 0，3 个测试通过"],
  [/^Success check passed$/, "成功检查已通过"],
  [/^Run completed$/, "运行完成"],
  [/^Created calc\.py with an add function and test_calc\.py with unit tests\.$/, "创建了含 add 函数的 calc.py 和含单元测试的 test_calc.py。（译文）"],
];
const toZh = (s: string) => {
  const hit = ZH.find(([re]) => re.test(s));
  return hit ? s.replace(hit[0], hit[1]) : s;
};

/** A recorded run, played back: the events, files and hashes are the ones in that capsule's log. */
export default function Replay({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  const say = zh ? toZh : (s: string) => s;
  const box = useRef<HTMLDivElement>(null);
  const feed = useRef<HTMLOListElement>(null);
  const [t, setT] = useState(END);
  const [playing, setPlaying] = useState(false);
  const [file, setFile] = useState("calc.py");
  const started = useRef(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        setT(0);
        setPlaying(true);
      }
    }, { threshold: 0.35 });
    o.observe(box.current!);
    return () => o.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const d = (now - last) / 1000;
      last = now;
      setT((v) => Math.min(END, v + d));
    }, 60);
    return () => clearInterval(id);
  }, [playing]);

  useEffect(() => {
    if (t >= END) setPlaying(false);
  }, [t]);

  const shown = useMemo(() => EVENTS.filter((e) => e.t <= t), [t]);
  const count = shown.length;
  useEffect(() => {
    const el = feed.current;
    if (el) el.scrollTop = el.scrollHeight;
    const f = shown[count - 1]?.file;
    if (f) setFile(f);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  const files = shown.filter((e) => e.file);
  const open = files.find((e) => e.file === file) ?? files[files.length - 1];
  const typed = open ? (open.body ?? "").slice(0, Math.max(1, Math.round((t - open.t) * 420))) : "";
  const model = count > HANDOVER ? "GigaChat-2-Pro" : "GigaChat-2-Max";
  const done = count === EVENTS.length;

  return (
    <div className="replay" ref={box}>
      <div className="bar">
        <span className={`name ${count > HANDOVER ? "b" : "a"}`}>{model}</span>
        <span className="state">{zh ? (done ? "已完成" : count > HANDOVER ? "接手继续" : "工作中") : done ? "Completed" : count > HANDOVER ? "Continuing the work" : "Working"}</span>
        <button type="button" onClick={() => { if (done) setT(0); setPlaying(done || !playing); }}>
          {zh ? (done ? "重新播放" : playing ? "暂停" : "播放") : done ? "Play again" : playing ? "Pause" : "Play"}
        </button>
      </div>
      <div className="replay-line" aria-hidden="true">
        <i style={{ width: `${(t / END) * 100}%` }} />
        {EVENTS.map((e, i) =>
          e.cp || e.type === "model_switch" ? (
            <b key={e.seq} className={`${e.cp ? "cp" : "sw"} ${side(i)} ${e.t <= t ? "on" : ""}`} style={{ left: `${(e.t / END) * 100}%` }} />
          ) : null,
        )}
      </div>
      <div className="replay-body">
        <ol className="feed" ref={feed} tabIndex={0} aria-label={zh ? "事件日志" : "Event log"}>
          {shown.map((e) => (
            <li key={e.seq} className={`${side(EVENTS.indexOf(e))} ${e.type}`}>
              <code className="hash" title={zh ? "此事件哈希的开头" : "Start of this event's hash"}>{e.hash}</code>
              <span>
                {say(e.text)}
                {e.meta && <small>{say(e.meta)}</small>}
              </span>
            </li>
          ))}
        </ol>
        <div className="files">
          <div className="file-tabs">
            {files.length ? files.map((e) => (
              <button key={e.seq} type="button" aria-pressed={open === e} onClick={() => setFile(e.file!)}>{e.file}</button>
            )) : <span>{zh ? "workspace/ 为空" : "workspace/ is empty"}</span>}
          </div>
          <pre><code>{typed}</code></pre>
        </div>
      </div>
    </div>
  );
}
