/** Illustration for a job with no published photo: the warehouse's footprint drawn to scale from its schedule
 *  (135 × 36 m, 9.5 m high). Labelled as an illustration; no conversions that need a stated basis. */
export function ScaleGraphic() {
  return (
    <div className="flex h-full w-full flex-col justify-center bg-navy p-4 text-navy-foreground sm:p-6" role="img" aria-label="Illustration: plan of the warehouse, 135 metres long and 36 metres wide, 9.5 metres high">
      <p className="text-[10px] font-bold uppercase tracking-wider text-ice">Illustration · plan to scale</p>
      <svg viewBox="0 0 300 110" className="mt-3 w-full" aria-hidden="true">
        <rect x="10" y="22" width="270" height="72" rx="2" fill="currentColor" opacity="0.16" stroke="var(--ice)" strokeWidth="1.5" />
        {Array.from({ length: 8 }, (_, i) => <line key={i} x1={10 + (i + 1) * 30} y1="22" x2={10 + (i + 1) * 30} y2="94" stroke="currentColor" opacity="0.15" />)}
        <line x1="10" y1="10" x2="280" y2="10" stroke="var(--ice)" strokeWidth="1" />
        <text x="145" y="7" textAnchor="middle" fontSize="10" fill="currentColor">135 m</text>
        <line x1="290" y1="22" x2="290" y2="94" stroke="var(--ice)" strokeWidth="1" />
        <text x="296" y="62" fontSize="10" fill="currentColor" textAnchor="middle" transform="rotate(90 296 62)">36 m</text>
      </svg>
      <p className="mt-3 text-sm text-navy-muted">9.5 m high</p>
    </div>
  );
}
