"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import log from "@/lib/replay.json";

type Ev = { seq: number; t: number; clock: string; type: string; hash: string; text: string; meta?: string; cp?: string; model?: string; file?: string; body?: string };
const EVENTS = log as Ev[];
const END = EVENTS[EVENTS.length - 1].t + 1;
const HANDOVER = EVENTS.findIndex((e) => e.type === "model_switch");
const side = (i: number) => (i >= HANDOVER ? "b" : "a");

/** A recorded run, played back: the events, files and hashes are the ones in that capsule's log. */
export default function Replay() {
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
      <div className="replay-bar">
        <span className={`who ${count > HANDOVER ? "b" : "a"}`}>{model}</span>
        <span className="state">{done ? "Completed" : count > HANDOVER ? "Continuing the work" : "Working"}</span>
        <button type="button" onClick={() => { if (done) setT(0); setPlaying(done || !playing); }}>
          {done ? "Play again" : playing ? "Pause" : "Play"}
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
        <ol className="feed" ref={feed} tabIndex={0} aria-label="Event log">
          {shown.map((e) => (
            <li key={e.seq} className={`${side(EVENTS.indexOf(e))} ${e.type}`}>
              <code className="hash" title="Start of this event's hash">{e.hash}</code>
              <span>
                {e.text}
                {e.meta && <small>{e.meta}</small>}
              </span>
            </li>
          ))}
        </ol>
        <div className="files">
          <div className="file-tabs">
            {files.length ? files.map((e) => (
              <button key={e.seq} type="button" aria-pressed={open === e} onClick={() => setFile(e.file!)}>{e.file}</button>
            )) : <span>workspace/ is empty</span>}
          </div>
          <pre><code>{typed}</code></pre>
        </div>
      </div>
    </div>
  );
}
