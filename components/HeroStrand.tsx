/**
 * The demo as one capsule's history, drawn once on load: run on model A, a kill -9 whose step
 * is rolled back, resume, a switch to model B, a move to a second machine, a fork onto three
 * models, the winner promoted, and the final root anchored on-chain.
 * Each element's --d is its start time in the drawing, in seconds.
 */

const Y = 118; // the main strand
const ROWS = [186, 220, 254]; // fork branches

type NodeProps = { x: number; y?: number; d: number; tone: "a" | "b" | "c" | "pass" | "fail"; head?: boolean };

function Node({ x, y = Y, d, tone, head }: NodeProps) {
  return (
    <g className={`st-node tone-${tone}${head ? " head" : ""}`} style={{ "--d": `${d}s` } as React.CSSProperties}>
      {head && <circle cx={x} cy={y} r={15} className="ring" />}
      <circle cx={x} cy={y} r={head ? 9 : 7} />
    </g>
  );
}

function Seg({ d, path, tone, dur = 0.35, dashed }: { d: number; path: string; tone: string; dur?: number; dashed?: boolean }) {
  return (
    <path
      d={path}
      pathLength={1}
      className={`st-line tone-${tone}${dashed ? " dashed" : ""}`}
      style={{ "--d": `${d}s`, "--dur": `${dur}s` } as React.CSSProperties}
    />
  );
}

function Note({ x, y, d, children, anchor = "middle", cls = "" }: {
  x: number; y: number; d: number; children: React.ReactNode; anchor?: "start" | "middle" | "end"; cls?: string;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} className={`st-note ${cls}`} style={{ "--d": `${d}s` } as React.CSSProperties}>
      {children}
    </text>
  );
}

export default function HeroStrand() {
  return (
    <div className="hero-strand">
      <svg
        viewBox="0 0 1200 290"
        role="img"
        aria-label="One capsule's history: four checkpoints on model A; a kill -9 whose half-done step is rolled back; resume; a switch to model B; a move to a second machine; a fork onto three models, two passing and one failing; the best branch promoted; its log root anchored on Robinhood Chain."
      >
        {/* model A: four checkpoints */}
        <Seg d={0.1} path={`M60,${Y} L270,${Y}`} tone="a" dur={0.7} />
        <Node x={60} d={0.1} tone="a" />
        <Node x={130} d={0.33} tone="a" />
        <Node x={200} d={0.56} tone="a" />
        <Node x={270} d={0.8} tone="a" />
        <Note x={165} y={Y + 40} d={0.5}>run on model A</Note>

        {/* the killed step: rolled back, never part of the history */}
        <Seg d={0.95} path={`M270,${Y} Q300,${Y} 318,${Y - 34}`} tone="lost" dashed dur={0.3} />
        <g className="st-kill" style={{ "--d": "1.25s" } as React.CSSProperties}>
          <path d={`M${318 - 6},${Y - 40} l12,12 M${318 + 6},${Y - 40} l-12,12`} />
        </g>
        <Note x={318} y={Y - 56} d={1.3} cls="fail">kill -9</Note>

        {/* resume, then switch to model B */}
        <Seg d={1.5} path={`M270,${Y} L460,${Y}`} tone="a" dur={0.45} />
        <Node x={380} d={1.72} tone="a" />
        <Note x={380} y={Y + 40} d={1.72}>resume</Note>
        <g className="st-switch" style={{ "--d": "1.95s" } as React.CSSProperties}>
          <rect x={460 - 7} y={Y - 7} width={14} height={14} transform={`rotate(45 460 ${Y})`} />
        </g>
        <Note x={460} y={Y - 30} d={1.95}>switch to model B</Note>
        <Seg d={2.0} path={`M460,${Y} L710,${Y}`} tone="b" dur={0.6} />
        <Node x={530} d={2.12} tone="b" />

        {/* the move to a second machine */}
        <g className="st-machine" style={{ "--d": "2.2s" } as React.CSSProperties}>
          <line x1={585} y1={20} x2={585} y2={276} />
          <text x={575} y={30} textAnchor="end">machine one</text>
          <text x={595} y={30}>machine two</text>
        </g>
        <Node x={640} d={2.35} tone="b" />
        <Note x={612} y={Y + 40} d={2.35}>export, import, resume</Note>
        <Node x={710} d={2.6} tone="b" />

        {/* fork onto three models from the same state */}
        <Note x={710} y={Y - 30} d={2.75}>fork onto three models</Note>
        {ROWS.map((y, i) => (
          <Seg
            key={y}
            d={2.85 + i * 0.08}
            path={`M710,${Y} L710,${y - 14} Q710,${y} 724,${y} L850,${y}`}
            tone={["a", "b", "c"][i]}
            dur={0.6}
          />
        ))}
        <Node x={850} y={ROWS[0]} d={3.45} tone="pass" />
        <Node x={850} y={ROWS[1]} d={3.5} tone="pass" />
        <Node x={850} y={ROWS[2]} d={3.55} tone="fail" />
        <Note x={866} y={ROWS[0] + 5} d={3.45} anchor="start" cls="small">passes</Note>
        <Note x={866} y={ROWS[1] + 5} d={3.5} anchor="start" cls="small">passes, costs more</Note>
        <Note x={866} y={ROWS[2] + 5} d={3.55} anchor="start" cls="small fail">fails its check</Note>

        {/* the parent waits, then takes the winner */}
        <Seg d={2.8} path={`M710,${Y} L960,${Y}`} tone="wait" dashed dur={0.8} />
        <Seg d={3.7} path={`M850,${ROWS[0] - 9} L850,${Y + 22} Q850,${Y} 872,${Y} L945,${Y}`} tone="a" dur={0.35} />
        <Node x={960} d={4.0} tone="a" head />
        <Note x={960} y={Y - 30} d={4.0}>promote the best</Note>

        {/* verify, then anchor the root */}
        <Seg d={4.15} path={`M975,${Y} L1100,${Y}`} tone="chain" dashed dur={0.35} />
        <g className="st-block" style={{ "--d": "4.45s" } as React.CSSProperties}>
          <rect x={1100} y={Y - 14} width={28} height={28} rx={4} />
          <path d={`M1107,${Y} l5,5 l9,-10`} />
        </g>
        <Note x={1114} y={Y + 44} d={4.5}>log root on</Note>
        <Note x={1114} y={Y + 63} d={4.5}>Robinhood Chain</Note>
      </svg>
    </div>
  );
}
