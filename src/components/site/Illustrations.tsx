// Explanatory drawings. Each is labelled "Illustration" where it appears; none shows a real WB job.

const stroke = "stroke-[var(--primary)]";
const rack = "fill-[var(--ice-soft)] stroke-[var(--primary)]";
const aisle = "fill-[var(--background)]";
const small = "fill-[var(--muted-foreground)] text-[10px]";

/** Plan views of the same room with conventional, mobile and automated racking. */
export function RackingPlan({ kind }: { kind: "conventional" | "mobile-racking" | "asrs" }) {
  if (kind === "asrs") {
    return (
      <svg viewBox="0 0 200 128" role="img" aria-label="Side view: tall racks on both sides of a single aisle with an automated crane" className="h-auto w-full">
        <rect x="10" y="10" width="180" height="96" rx="4" className={`${aisle} ${stroke}`} strokeWidth="1.5" />
        {[0, 1, 2, 3, 4, 5].map((r) => <rect key={`a${r}`} x="20" y={18 + r * 14} width="70" height="11" className={rack} strokeWidth="1" />)}
        {[0, 1, 2, 3, 4, 5].map((r) => <rect key={`b${r}`} x="110" y={18 + r * 14} width="70" height="11" className={rack} strokeWidth="1" />)}
        <rect x="94" y="14" width="12" height="90" className="fill-[var(--primary)]" />
        <rect x="91" y="48" width="18" height="10" className="fill-[var(--navy)]" />
        <text x="100" y="122" textAnchor="middle" className={small}>side view · crane in one aisle</text>
      </svg>
    );
  }
  const rows = kind === "mobile-racking" ? [12, 28, 44, 76, 92] : [12, 28, 54, 70, 96];
  return (
    <svg viewBox="0 0 200 128" role="img" aria-label={kind === "mobile-racking" ? "Plan view: racks packed together with one open aisle" : "Plan view: pairs of fixed racks with an aisle between each pair"} className="h-auto w-full">
      <rect x="10" y="6" width="180" height="104" rx="4" className={`${aisle} ${stroke}`} strokeWidth="1.5" />
      {rows.map((y) => <rect key={y} x="22" y={y} width="156" height="14" className={rack} strokeWidth="1" />)}
      {kind === "mobile-racking" ? (
        <text x="100" y="69" textAnchor="middle" className={small}>one aisle opens where needed</text>
      ) : (
        <>
          <text x="100" y="50" textAnchor="middle" className={small}>aisle</text>
          <text x="100" y="92" textAnchor="middle" className={small}>aisle</text>
        </>
      )}
      <text x="100" y="124" textAnchor="middle" className={small}>plan view</text>
    </svg>
  );
}

/** The four parts of a vapour-compression cycle in order, with the expansion device included. */
export function RefrigerationCycle() {
  const label = "fill-[var(--foreground)] text-[13px] font-semibold";
  const sub = "fill-[var(--muted-foreground)] text-[11px]";
  const box = "fill-[var(--background)] stroke-[var(--primary)]";
  return (
    <svg viewBox="0 0 640 330" role="img" aria-labelledby="cycle-title cycle-desc" className="h-auto w-full">
      <title id="cycle-title">Simplified refrigeration cycle</title>
      <desc id="cycle-desc">Inside the cold room the evaporator absorbs heat. The compressor raises the refrigerant's pressure, the condenser outside releases the heat, and the expansion valve drops the pressure before the refrigerant returns to the evaporator. A controller holds the set temperature.</desc>
      <rect x="16" y="30" width="270" height="270" rx="10" className="fill-[var(--ice-soft)] stroke-[var(--primary)]" strokeWidth="2" />
      <text x="34" y="58" className={label}>Cold room</text>
      <text x="34" y="76" className={sub}>insulated panels keep heat out</text>
      <rect x="110" y="120" width="150" height="50" rx="6" className={box} strokeWidth="2" />
      <text x="185" y="142" textAnchor="middle" className={label}>1 · Evaporator</text>
      <text x="185" y="159" textAnchor="middle" className={sub}>absorbs heat</text>
      <rect x="34" y="236" width="120" height="44" rx="6" className="fill-[var(--background)] stroke-[var(--border)]" strokeWidth="2" />
      <text x="94" y="263" textAnchor="middle" className={label}>Controller</text>
      {/* evaporator → compressor (low-pressure vapour) */}
      <path d="M260 135 H430 V200" fill="none" className="stroke-[var(--primary)]" strokeWidth="3" markerEnd="url(#arr)" />
      <rect x="380" y="200" width="110" height="58" rx="8" className={box} strokeWidth="2" />
      <text x="435" y="226" textAnchor="middle" className={label}>2 · Compressor</text>
      <text x="435" y="243" textAnchor="middle" className={sub}>raises pressure</text>
      {/* compressor → condenser (hot gas) */}
      <path d="M490 229 H565 V122" fill="none" className="stroke-[var(--primary)]" strokeWidth="3" markerEnd="url(#arr)" />
      <rect x="494" y="52" width="142" height="70" rx="8" className={box} strokeWidth="2" />
      <text x="565" y="82" textAnchor="middle" className={label}>3 · Condenser</text>
      <text x="565" y="99" textAnchor="middle" className={sub}>releases heat outside</text>
      {/* condenser → expansion valve (liquid) */}
      <path d="M494 80 H392" fill="none" className="stroke-[var(--ice)]" strokeWidth="3" markerEnd="url(#arr)" />
      <rect x="300" y="58" width="92" height="44" rx="6" className={box} strokeWidth="2" />
      <text x="346" y="78" textAnchor="middle" className={label}>4 · Expansion</text>
      <text x="346" y="93" textAnchor="middle" className={sub}>valve</text>
      {/* expansion valve → evaporator (cold liquid) */}
      <path d="M300 80 H240 V120" fill="none" className="stroke-[var(--ice)]" strokeWidth="3" markerEnd="url(#arr)" />
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="fill-[var(--primary)]" />
        </marker>
      </defs>
      <text x="320" y="322" textAnchor="middle" className={sub}>dark line: vapour · light line: liquid</text>
    </svg>
  );
}

/** One plan of the same room that rearranges itself for each storage type, so the change is visible. */
export const RACKING_PLAN_LABEL = { conventional: "An aisle between every pair of racks", "mobile-racking": "Racks roll together; one aisle opens where needed", asrs: "Dense racks either side of one crane aisle" } as const;

export function RackingSwitchPlan({ kind }: { kind: "conventional" | "mobile-racking" | "asrs" }) {
  // Six racks; their positions per type (plan view, y in viewBox units).
  const Y = {
    conventional: [10, 24, 50, 64, 90, 104],
    "mobile-racking": [10, 24, 38, 72, 86, 100],
    asrs: [10, 24, 38, 76, 90, 104],
  }[kind];
  const label = { conventional: "an aisle between every pair of racks", "mobile-racking": "racks roll together; one aisle opens where needed", asrs: "dense racks either side of one crane aisle" }[kind];
  return (
    <svg viewBox="0 0 220 126" role="img" aria-label={`Plan view illustration: ${label}`} className="h-auto w-full">
      <rect x="6" y="4" width="208" height="118" rx="4" className={`${aisle} ${stroke}`} strokeWidth="1.5" />
      {Y.map((y, i) => (
        <rect key={i} x="20" y="0" width="180" height="12" className={`${rack} rack-move`} strokeWidth="1" style={{ transform: `translateY(${y}px)` }} />
      ))}
      <rect x="20" y="0" width="16" height="10" rx="2" className={`fill-[var(--navy)] crane ${kind === "asrs" ? "crane-on" : ""}`} style={{ transform: "translateY(58px)" }} />
    </svg>
  );
}
