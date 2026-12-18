"use client";
import { useState } from "react";
import type { Lang } from "@/lib/lang";

/** A copy button for a code block; says "Copied" for two seconds after a click. */
export default function Copy({ text, lang = "en" }: { text: string; lang?: Lang }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setDone(true);
        setTimeout(() => setDone(false), 2000);
      }}
    >
      {lang === "zh" ? (done ? "已复制" : "复制") : done ? "Copied" : "Copy"}
    </button>
  );
}
