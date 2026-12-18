import type { ReactNode } from "react";
import { GITHUB } from "@/lib/content";

export const RUNTIME = `${GITHUB}/capsoryn`;
export const BLOB = `${RUNTIME}/blob/main`;

type Section = { title: string; text: ReactNode };

/** The home page's words. One file per language: home.en.tsx and home.zh.tsx. */
export type HomeText = {
  h1: string[];
  lede: ReactNode;
  run: string;
  tryIt: string;
  scenes: { scene: string; title: string; text: string; cmd: string[] }[];
  replay: Section;
  dashboard: Section & { label: string };
  folder: Section;
  api: Section & { guide: string; where: string; goal: string };
  measured: Section & {
    trials: string;
    tallies: [string, string, string];
    items: { chart?: "trials" | "tallies"; n: string; what: string; note: string; link: [string, string] }[];
  };
  limits: Section & { items: [string, string][] };
  start: Section & { terminal: string; quickstart: string };
};
