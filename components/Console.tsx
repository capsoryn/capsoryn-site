"use client";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/lang";
import type { Scene } from "@/lib/stage";

const COMMANDS: { scene: Scene; label: string; cmd: string; out: [string, string] }[] = [
  { scene: "kill", label: "Kill it", cmd: "kill -9 4127", out: ["process gone mid-step", "resumed from cp-0004, nothing before it lost"] },
  { scene: "switch", label: "Switch model", cmd: "capsoryn switch demo --model gigachat/GigaChat-2-Pro", out: ["model replaced", "same task, files and conversation"] },
  { scene: "move", label: "Move machine", cmd: "capsoryn export demo -o demo.capsule", out: ["packed into one file", "imported on machine two, every byte checked"] },
  { scene: "fork", label: "Fork it", cmd: "capsoryn fork demo --from cp-0003 --models a,b,c", out: ["three branches, one starting state", "compare them, keep the one that passes"] },
  { scene: "prove", label: "Prove it", cmd: "capsoryn verify demo", out: ["every event links to the one before", "intact"] },
];

const ZH: Record<string, [string, string, string]> = {
  kill: ["终止它", "进程中途消失", "已从 cp-0004 恢复，之前的工作都在"],
  switch: ["更换模型", "模型已更换", "任务、文件和对话不变"],
  move: ["换台机器", "已打包成一个文件", "已在第二台机器导入，逐字节校验通过"],
  fork: ["分叉", "三个分支，同一个起点", "比较结果，留下通过的那个"],
  prove: ["验证它", "每个事件都与前一个相连", "记录完整"],
};

/** The hero's controls: each button runs a command on the capsule above it. */
export default function Console({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  const [at, setAt] = useState<number | null>(null);
  const [line, setLine] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function run(i: number) {
    timers.current.forEach(clearTimeout);
    setAt(i);
    setLine(0);
    window.dispatchEvent(new CustomEvent("capsule", { detail: COMMANDS[i].scene }));
    timers.current = [setTimeout(() => setLine(1), 650), setTimeout(() => setLine(2), 2500)];
    // a switch or a crash ends back at a running agent; the others hold until the next command
    if (COMMANDS[i].scene === "kill" || COMMANDS[i].scene === "switch")
      timers.current.push(setTimeout(() => window.dispatchEvent(new CustomEvent("capsule", { detail: "run" })), 4200));
  }

  const c = at === null ? null : COMMANDS[at];
  const out = c && (zh ? ZH[c.scene].slice(1) : c.out);
  return (
    <div className="console">
      <div className="console-keys" role="group" aria-label={zh ? "在胶囊上试一个命令" : "Try a command on the capsule"}>
        {COMMANDS.map((k, i) => (
          <button key={k.scene} type="button" aria-pressed={at === i} onClick={() => run(i)}>
            {zh ? ZH[k.scene][0] : k.label}
          </button>
        ))}
      </div>
      <div className="console-out" aria-live="polite">
        {c && out ? (
          <>
            <code className="cmd">{c.cmd}</code>
            {line > 0 && <code>{out[0]}</code>}
            {line > 1 && <code className="ok">{out[1]}</code>}
          </>
        ) : (
          <code>{zh ? "选一个命令，看看它对智能体做了什么。" : "Pick a command. The capsule shows what it does to an agent."}</code>
        )}
      </div>
    </div>
  );
}
