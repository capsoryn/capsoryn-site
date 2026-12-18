import Link from "next/link";
import { APP, GITHUB } from "@/lib/content";
import { BLOB, type HomeText } from "@/lib/home";

const text: HomeText = {
  h1: ["Intelligence without a fixed runtime."],
  lede: <>Capsoryn preserves an AI agent&rsquo;s working state in a portable execution container. Checkpoint its progress, switch models, migrate between machines and resume without starting over.</>,
  run: "Run your first agent",
  tryIt: "Try it in your browser",
  scenes: [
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
],
  replay: {
    title: "Watch one model finish what another started",
    text: <>This is a recording, not a mock-up. GigaChat-2-Max wrote the code, then GigaChat-2-Pro took over the same capsule, ran the tests and finished. Recorded 18 December 2026, with the long waits shortened.</>,
  },
  dashboard: {
    title: "See a crash, then the comeback",
    text: <>The <a href={`${GITHUB}/capsoryn-web`}>dashboard</a> runs on your own computer and follows your agents live, or <a href={APP}>use it online</a>: sign in with your email or wallet and run a few small agents a day on GigaChat. Here a run is killed mid-step, then resumed from its last checkpoint until its files are done. It&rsquo;s the real dashboard with the scripted test model; only the timing is edited and a pointer added.</>,
    label: "Screen recording of the dashboard: an agent is running, is killed, shows as interrupted, then resumes, passes its check and shows the files it wrote.",
  },
  folder: {
    title: "The whole agent is a folder",
    text: <>Nothing lives in a process, a vendor&rsquo;s session or a database. Copy it, back it up, open any file below. The format is an <Link href="/spec/">open spec</Link>, so other runtimes can resume a capsule too.</>,
  },
  api: {
    title: "Run agents from your own code",
    text: <><code>capsoryn serve</code> starts an API on your computer. Create an agent, start it and follow every step live, then pause, fork or verify it, from any language.</>,
    guide: "Read the API guide",
    where: "On your computer",
    goal: "Add a function that parses ISO dates, with tests.",
  },
  measured: {
    title: "Measured, including the misses",
    text: <>Run on 17 and 18 December 2026. The raw data is in the repository, and the <Link href="/docs/smoke/">full report</Link> lists what failed.</>,
    trials: "100 trials: 98 recovered, 2 had already finished",
    tallies: ["Max, then Pro", "Max alone", "Pro alone"],
    items: [
  {
    chart: "trials",
    n: "98 of 98",
    what: "crashed runs recovered",
    note: "We killed 100 runs at random moments in the Docker sandbox. Two had already finished; the rest resumed, completed and verified.",
    link: ["Crash trials", `${BLOB}/bench/results/2026-12-17-recovery-docker/trials.csv`],
  },
  {
    chart: "tallies",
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
],
  },
  limits: {
    title: "What it doesn’t do",
    text: <>Read <Link href="/docs/limits/">all the limits</Link> and the <Link href="/docs/security/">security model</Link> before you rely on it.</>,
    items: [
      ["Switching moves the work, not the mind.", "The next model reads everything the last one did, then makes its own choices."],
      ["A receipt proves the record, not the result.", "It shows the log wasn’t changed, not that the agent’s code is right."],
      ["A crash costs one step.", "The step in progress runs again, and its model call is paid for twice."],
      ["The sandbox has no network.", "Packages a task needs must already be in the image."],
    ],
  },
  start: {
    title: "Start one now. No API key.",
    text: "The first run uses a scripted model: free, and the same every time. You need Python 3.11 or newer, git and Docker.",
    terminal: "Terminal",
    quickstart: "Quickstart",
  },
};

export default text;
