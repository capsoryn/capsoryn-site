"use client";
import { useState } from "react";
import files from "@/lib/capsule.json";
import type { Lang } from "@/lib/lang";

const ZH: Record<string, string> = {
  "manifest.json": "名称、模型、状态和当前检查点",
  "task.json": "目标、判断成败的命令，以及预算",
  "state/transcript.jsonl": "完整对话，格式不属于任何厂商",
  "workspace/": "智能体的文件，也是沙箱唯一能看到的文件夹",
  "workspace.git/": "文件的历史，存放在沙箱碰不到的地方",
  "checkpoints/": "每步一个：一次提交、对话长度和日志根哈希",
  "events.jsonl": "每次模型调用和工具调用，以哈希相连",
  "receipts/": "把日志根哈希写到 Robinhood Chain 上的交易",
};

/** A finished capsule, opened: every file here was written by a real run of the quickstart task. */
export default function Explorer({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  const [at, setAt] = useState(0);
  const [path, what, body] = files[at];
  return (
    <div className="explorer panel">
      <div className="bar">
        <span className="name"><i className="sq on" />capsules / demo</span>
        <span className="state">{zh ? "已完成，6 个检查点" : "Completed, 6 checkpoints"}</span>
      </div>
      <div className="explorer-body">
        <ul aria-label={zh ? "胶囊里的文件" : "Files in the capsule"}>
          {files.map(([p], i) => (
            <li key={p}>
              <button type="button" aria-pressed={at === i} onClick={() => setAt(i)}>
                <i className={p.endsWith("/") ? "dir" : "doc"} />{p}
              </button>
            </li>
          ))}
        </ul>
        <div className="explorer-file">
          <p><code>{path}</code>{zh ? (ZH[path] ?? what) : what}</p>
          <pre tabIndex={0} aria-label={zh ? `${path} 的内容` : `Contents of ${path}`}><code>{body}</code></pre>
        </div>
      </div>
    </div>
  );
}
