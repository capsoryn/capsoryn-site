"use client";
import { useState } from "react";
import files from "@/lib/capsule.json";

/** A finished capsule, opened: every file here was written by a real run of the quickstart task. */
export default function Explorer() {
  const [at, setAt] = useState(0);
  const [path, what, body] = files[at];
  return (
    <div className="explorer panel">
      <div className="bar">
        <span className="name"><i className="sq on" />capsules / demo</span>
        <span className="state">Completed, 6 checkpoints</span>
      </div>
      <div className="explorer-body">
        <ul aria-label="Files in the capsule">
          {files.map(([p], i) => (
            <li key={p}>
              <button type="button" aria-pressed={at === i} onClick={() => setAt(i)}>
                <i className={p.endsWith("/") ? "dir" : "doc"} />{p}
              </button>
            </li>
          ))}
        </ul>
        <div className="explorer-file">
          <p><code>{path}</code>{what}</p>
          <pre tabIndex={0} aria-label={`Contents of ${path}`}><code>{body}</code></pre>
        </div>
      </div>
    </div>
  );
}
