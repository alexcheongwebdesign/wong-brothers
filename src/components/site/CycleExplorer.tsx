import { useState } from "react";
import { RefrigerationCycle } from "@/components/site/Illustrations";
import { Disclosure } from "@/components/site/Disclosure";

export type CyclePart = { t: string; d: string };

// Four large numbered stages in one loop. Coordinates are in a 340 × 300 box so the labels stay
// around 14–16 CSS px even on a 360 px phone.
const NODES = [
  { x: 78, y: 150, short: "Evaporator", where: "in the room" },
  { x: 170, y: 52, short: "Compressor", where: "" },
  { x: 262, y: 150, short: "Condenser", where: "outside" },
  { x: 170, y: 248, short: "Expansion valve", where: "" },
];
// The flow leaving each stage, to the next one. Cold side blue, hot side orange.
const SEGMENTS = [
  { d: "M100 126 Q118 70 146 58", hot: false },
  { d: "M194 58 Q222 70 240 126", hot: true },
  { d: "M240 174 Q222 230 194 242", hot: true },
  { d: "M146 242 Q118 230 100 174", hot: false },
];

/** The refrigeration loop as four big numbered stages. Choosing a stage highlights it and traces the
 *  flow it sends on, once. The full technical schematic stays one step away. */
export function CycleExplorer({ parts }: { parts: CyclePart[] }) {
  const [sel, setSel] = useState(0);
  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
      <figure className="rounded-lg border border-border bg-background p-3 sm:p-6" data-avoid-float>
        <svg viewBox="0 0 340 300" role="img" aria-label={`Refrigeration loop. Highlighted: ${sel + 1}, ${parts[sel]!.t}.`} className="h-auto w-full">
          <rect x="8" y="20" width="150" height="262" rx="10" className="fill-[var(--ice-soft)]" />
          <text x="18" y="40" className="fill-[var(--navy)] text-[13px] font-semibold">Inside</text>
          <text x="330" y="40" textAnchor="end" className="fill-[var(--muted-foreground)] text-[13px] font-semibold">Outside</text>
          {SEGMENTS.map((s, i) => (
            <path key={i} d={s.d} fill="none" strokeWidth="4" strokeLinecap="round" markerEnd={`url(#cyc-arrow-${s.hot ? "hot" : "cold"})`} className={s.hot ? "stroke-[#d97a2b]" : "stroke-[var(--primary)]"} opacity={i === sel ? 0.25 : 0.55} />
          ))}
          <path key={`trace-${sel}`} d={SEGMENTS[sel]!.d} pathLength={1} fill="none" strokeWidth="7" className={`flow-path ${SEGMENTS[sel]!.hot ? "stroke-[#d97a2b]" : "stroke-[var(--primary)]"}`} />
          <defs>
            <marker id="cyc-arrow-cold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" className="fill-[var(--primary)]" /></marker>
            <marker id="cyc-arrow-hot" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" className="fill-[#d97a2b]" /></marker>
          </defs>
          {NODES.map((n, i) => (
            <g key={i} className="cursor-pointer" onClick={() => setSel(i)}>
              <circle cx={n.x} cy={n.y} r="24" strokeWidth="3" className={`transition-[fill] duration-200 ${i === sel ? "fill-[var(--primary)] stroke-[var(--primary)]" : "fill-[var(--background)] stroke-[var(--primary)]"}`} />
              <text x={n.x} y={n.y + 7} textAnchor="middle" className={`text-[20px] font-bold ${i === sel ? "fill-[var(--primary-foreground)]" : "fill-[var(--primary)]"}`}>{i + 1}</text>
              <text x={n.x + (i === 2 ? 22 : i === 0 ? -22 : 0)} y={i === 1 ? n.y - 32 : n.y + 44} textAnchor="middle" className="fill-[var(--foreground)] text-[14px] font-semibold">{n.short}</text>
            </g>
          ))}
        </svg>
        <figcaption className="mt-2 text-xs text-muted-foreground"><span className="mr-1.5 rounded bg-ice-soft px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy">Diagram</span>Simplified. Blue is the cold, low-pressure side; orange is the hot side.</figcaption>
      </figure>
      <div>
        <ol className="grid gap-2" aria-label="Stages of the loop">
          {parts.map((p, i) => (
            <li key={p.t}>
              <button type="button" aria-pressed={i === sel} onClick={() => setSel(i)} onFocus={() => setSel(i)} className="choice-row flex w-full gap-4 rounded-md p-3 text-left hover:bg-surface aria-pressed:bg-ice-soft" data-active={i === sel || undefined}>
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${i === sel ? "bg-primary text-primary-foreground" : "border-2 border-primary text-primary"}`}>{i + 1}</span>
                <span>
                  <span className="block font-bold">{p.t}</span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">{p.d}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <Disclosure id="cycle-schematic" summary="Open the full schematic" className="mt-4" triggerClassName="min-h-12 rounded-md border border-border px-4 hover:border-primary" panelClassName="pt-4">
          <div className="overflow-x-auto"><div className="min-w-[560px]"><RefrigerationCycle /></div></div>
          <p className="mt-2 text-xs text-muted-foreground">Real plant adds controls, safety devices and often several evaporators and compressors per circuit. Scroll sideways on a phone.</p>
        </Disclosure>
      </div>
    </div>
  );
}
