import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { EnquireLink } from "./blocks";
import type { EnquiryContext } from "./enquiry-context";

/* "What needs cooling?" Three buyer tasks visible together; one opens at a time with its answer, an example
   and a matching enquiry. The diagram beside them follows the row being looked at. Deep links to each id open
   that row. Rows carry data-enquiry-* so the header Quote and WhatsApp follow an explicit choice. */

type Need = {
  id: "water-chillers" | "process-cooling" | "blast-freezing";
  title: string; line: string; ctx: EnquiryContext; action: string;
  body: ReactNode; question?: { q: string; a: ReactNode };
};

const NEEDS: Need[] = [
  {
    id: "water-chillers", title: "Cool equipment with chilled water", line: "Water chillers",
    ctx: { service: "process", item: "water-chillers" }, action: "Ask about chilled water",
    body: <>A water chiller supplies cold water to equipment or a production line. At the KLIA flight kitchen four water chillers serve chilled-water-cooled condensers. <Link to="/projects/$projectId" params={{ projectId: "klia-flight-kitchen" }} className="font-semibold text-primary hover:underline">KLIA flight kitchen</Link></>,
    question: { q: "Do I need a chiller room or a water chiller?", a: <>A chiller room keeps goods cold. A water chiller supplies cold water to equipment or a process. <Link to="/cold-rooms" hash="room-types" className="font-semibold text-primary hover:underline">Chiller rooms</Link></> },
  },
  {
    id: "process-cooling", title: "Remove heat while a line runs", line: "Process cooling",
    ctx: { service: "process", item: "process-cooling" }, action: "Discuss my production line",
    body: <>Production lines often need heat taken out of a product, a liquid or a machine while it runs. Tell us what needs cooling, the target temperature and how many hours a day it runs. We'll help you choose the equipment, even if you're not sure of the technical name.</>,
  },
  {
    id: "blast-freezing", title: "Chill or freeze a batch quickly", line: "Blast chilling and freezing",
    ctx: { service: "cold-room", item: "blast-freezers" }, action: "Ask about blast freezing",
    body: <>Sized around batch weight and the time available. For a tuna processor in the Maldives we built five blast freezers, each for 8,000 kg a day taken to −20 °C core. <Link to="/projects/$projectId" params={{ projectId: "maldives-food-processing" }} className="font-semibold text-primary hover:underline">The Maldives project</Link></>,
    question: { q: "Can I use a freezer room to freeze a warm batch?", a: <>A holding freezer stores goods that are already frozen. To bring a batch down quickly, tell us the batch weight and the time available.</> },
  },
];

/** Small labelled diagrams, one per need. The highlighted path draws once when it appears. */
export function NeedDiagram({ id }: { id: Need["id"] }) {
  const box = "fill-background stroke-[var(--navy)]";
  const txt = "fill-[var(--navy)] text-[11px] font-semibold";
  const note = "fill-[var(--muted-foreground)] text-[10px]";
  if (id === "water-chillers") return (
    <svg viewBox="0 0 320 200" className="h-full w-full" role="img" aria-label="Diagram: a water chiller sends cold water to equipment, and warmer water returns to the chiller">
      <rect x="16" y="70" width="96" height="60" rx="6" className={box} strokeWidth="1.5" /><text x="64" y="104" textAnchor="middle" className={txt}>Water chiller</text>
      <rect x="208" y="70" width="96" height="60" rx="6" className={box} strokeWidth="1.5" /><text x="256" y="98" textAnchor="middle" className={txt}>Equipment or</text><text x="256" y="112" textAnchor="middle" className={txt}>condenser</text>
      <path className="flow-path" d="M112 84 H208" stroke="var(--primary)" strokeWidth="4" fill="none" pathLength="1" />
      <path className="flow-path flow-late" d="M208 116 H112" stroke="#e08a3a" strokeWidth="4" fill="none" pathLength="1" />
      <text x="160" y="74" textAnchor="middle" className={note}>cold water out</text><text x="160" y="134" textAnchor="middle" className={note}>warmer water back</text>
    </svg>
  );
  if (id === "process-cooling") return (
    <svg viewBox="0 0 320 200" className="h-full w-full" role="img" aria-label="Diagram: products move along a production line while a cooling unit removes their heat">
      <rect x="20" y="132" width="280" height="10" rx="5" className="fill-[var(--muted)]" />
      {[40, 100, 160, 220].map((x) => <rect key={x} x={x} y="108" width="36" height="24" rx="3" className={box} strokeWidth="1.5" />)}
      <rect x="110" y="22" width="100" height="40" rx="6" className={box} strokeWidth="1.5" /><text x="160" y="46" textAnchor="middle" className={txt}>Cooling unit</text>
      {[118, 160, 202].map((x, i) => <path key={x} className={`flow-path ${i ? "flow-late" : ""}`} d={`M${x} 104 V66`} stroke="#e08a3a" strokeWidth="3" fill="none" pathLength="1" />)}
      <text x="160" y="166" textAnchor="middle" className={note}>heat taken out while the line runs</text>
    </svg>
  );
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" role="img" aria-label="Diagram: a warm batch goes into a blast freezer and comes out at its target core temperature">
      <rect x="6" y="76" width="84" height="48" rx="6" className={box} strokeWidth="1.5" /><text x="48" y="104" textAnchor="middle" className={txt}>Warm batch</text>
      <rect x="120" y="56" width="90" height="88" rx="6" className={box} strokeWidth="1.5" /><text x="165" y="96" textAnchor="middle" className={txt}>Blast</text><text x="165" y="110" textAnchor="middle" className={txt}>freezer</text>
      <rect x="244" y="76" width="60" height="48" rx="6" className="fill-[var(--ice-soft)] stroke-[var(--primary)]" strokeWidth="1.5" /><text x="274" y="98" textAnchor="middle" className={txt}>Core</text><text x="274" y="111" textAnchor="middle" className={txt}>temp.</text>
      <path className="flow-path" d="M90 100 H120" stroke="#e08a3a" strokeWidth="4" fill="none" pathLength="1" />
      <path className="flow-path flow-late" d="M210 100 H244" stroke="var(--primary)" strokeWidth="4" fill="none" pathLength="1" />
      <text x="165" y="166" textAnchor="middle" className={note}>sized by batch weight and time</text>
    </svg>
  );
}

export function CoolingNeeds() {
  const [open, setOpen] = useState<Need["id"] | null>(null);
  const [look, setLook] = useState<Need["id"]>("water-chillers");
  // Deep links (#water-chillers, #process-cooling, #blast-freezing) open their answer.
  useEffect(() => {
    const check = () => {
      const h = window.location.hash.slice(1);
      const n = NEEDS.find((x) => x.id === h);
      if (n) { setOpen(n.id); setLook(n.id); requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(n.id)?.scrollIntoView({ block: "start" }))); }
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);
  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
      <div>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What needs cooling?</h2>
        <ul className="mt-6 border-t border-border">
          {NEEDS.map((n) => {
            const isOpen = open === n.id;
            return (
              <li key={n.id} id={n.id} data-enquiry-explicit data-enquiry-service={n.ctx.service} data-enquiry-item={n.ctx.item} className="scroll-mt-24 border-b border-border">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${n.id}-answer`}
                  data-active={isOpen || undefined}
                  onClick={() => { setOpen(isOpen ? null : n.id); setLook(n.id); }}
                  onFocus={() => setLook(n.id)}
                  onMouseMove={(e) => { if (e.movementX || e.movementY) setLook(n.id); }}
                  className="choice-row relative flex min-h-16 w-full items-center justify-between gap-4 py-4 pl-4 pr-1 text-left hover:text-primary"
                >
                  <span className="choice-mark absolute left-0 top-3 bottom-3 w-1 rounded-full bg-primary" aria-hidden />
                  <span>
                    <span className="block text-lg font-bold leading-snug sm:text-xl">{n.title}</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{n.line}</span>
                  </span>
                  <ChevronDown className="disclosure-chevron h-5 w-5 shrink-0" aria-hidden />
                </button>
                <div id={`${n.id}-answer`} className="disclosure-panel" data-open={isOpen || undefined} inert={!isOpen}>
                  <div className="min-h-0 overflow-hidden">
                    <div className="pb-5 pl-4 pr-1">
                      <p className="leading-relaxed text-muted-foreground">{n.body}</p>
                      {n.question && (
                        <div className="mt-4 rounded-md bg-surface p-4 text-sm">
                          <p className="font-semibold">{n.question.q}</p>
                          <p className="mt-1 text-muted-foreground">{n.question.a}</p>
                        </div>
                      )}
                      <figure className="mt-4 rounded-md border border-border bg-surface p-3 lg:hidden" data-avoid-float>
                        <div className="aspect-[8/5]">{isOpen && <div className="need-diagram h-full"><NeedDiagram id={n.id} /></div>}</div>
                        <figcaption className="mt-1 text-[11px] text-muted-foreground"><span className="font-bold uppercase tracking-wider text-navy">Diagram</span> · Simplified</figcaption>
                      </figure>
                      <EnquireLink ctx={n.ctx} className="mt-3">{n.action}</EnquireLink>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-5 grid gap-2 text-sm">
          <p><span className="font-semibold">Storing chilled or frozen goods?</span> <Link to="/cold-rooms" hash="room-types" className="font-semibold text-primary hover:underline">See cold room types</Link></p>
          <p><span className="font-semibold">Not sure which system you need?</span> <span className="text-muted-foreground">Tell us what you need to cool, roughly how much and the target temperature if you know it.</span> <EnquireLink ctx={{ service: "unsure" }} className="text-sm">Start with what you know</EnquireLink></p>
        </div>
      </div>
      <figure className="hidden lg:sticky lg:top-24 lg:block lg:self-start" data-avoid-float>
        <div className="relative aspect-[8/5] rounded-lg border border-border bg-surface p-4">
          {NEEDS.map((n) => (
            <div key={n.id} className="need-diagram absolute inset-4" data-active={look === n.id || undefined} aria-hidden={look !== n.id || undefined}>
              {look === n.id && <NeedDiagram id={n.id} />}
            </div>
          ))}
        </div>
        <figcaption className="mt-2 flex items-start gap-1.5 text-xs text-muted-foreground"><span className="rounded bg-ice-soft px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy">Diagram</span>Simplified. {NEEDS.find((n) => n.id === look)!.line}.</figcaption>
      </figure>
    </div>
  );
}
