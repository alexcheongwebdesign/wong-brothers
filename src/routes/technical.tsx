import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Disclosure } from "@/components/site/Disclosure";
import { SiteLayout } from "@/components/site/Layout";
import { CaptionedPhoto, Container, EnquireLink, EnquiryBand, OnThisPage, SectionHead } from "@/components/site/blocks";
import { CLEAN_ROOM_PANEL_OPTIONS, DOOR_NOTE, DOOR_VARIANTS, DOORS, IMG, PANEL_SPECS, PANEL_USES, techItem } from "@/components/site/content";
import { pageHead } from "@/components/site/seo";
import { DOOR_PHOTOS } from "@/components/site/wb-media";

export const Route = createFileRoute("/technical")({
  head: () =>
    pageHead({
      title: "Cold Room Panels, Doors & Windows: Specifications | Wong Brothers Refrigeration",
      description: "Specifications for Wong Brothers polyurethane cold room panels (50–150 mm, up to 12 m) and insulated doors: hinged, manual and automatic sliding, swing, sectional and office doors.",
      path: "/technical",
      image: IMG.agilitic.src,
    }),
  component: Technical,
});

const PANEL_COMMON = ["Thickness", "Widths", "Lengths"];
const VARIANT_ASK: Record<string, string> = { "hinged-variants": "Ask about hinged doors", "hatch-door": "Ask about hatch doors", "glass-door": "Ask about glass doors", window: "Ask about windows" };

const SECTIONS = [
  { id: "panels", label: "Panels" },
  { id: "doors", label: "Doors" },
  { id: "other-doors", label: "Windows and other doors" },
  { id: "clean-room-panels", label: "Clean-room panels" },
];

function Spec({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="divide-y divide-border border-y border-border text-sm">
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr]">
          <dt className="text-muted-foreground">{k}</dt>
          <dd className="font-medium">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Door photos are the selector; the chosen door's photo, opening sizes, features and quote sit together.
 *  Every door keeps its own #id (on its selector), so old and shared links still open that door. */
// How each documented door opens, drawn in plan (or elevation for the roll-up door).
const DOOR_MOTION: Record<string, { label: string; kind: "hinge" | "double-swing" | "slide" | "bi-slide" | "roll" }> = {
  "standard-hinged-door": { label: "Hinged: swings open on one side", kind: "hinge" },
  "office-type-door": { label: "Hinged: swings open on one side", kind: "hinge" },
  "swing-door": { label: "Double swing: pushes open either way, then closes itself", kind: "double-swing" },
  "manual-sliding-door": { label: "Sliding: the leaf runs along the wall on a top track", kind: "slide" },
  "auto-sliding-door": { label: "Automatic bi-parting: two leaves slide apart", kind: "bi-slide" },
  "sectional-rolled-up-door": { label: "Sectional: panels roll up overhead", kind: "roll" },
};

function DoorMotion({ id }: { id: string }) {
  const m = DOOR_MOTION[id];
  if (!m) return null;
  const leaf = "fill-[var(--primary)]";
  return (
    <figure className="mt-5 flex items-center gap-4 rounded-md bg-surface p-3" data-avoid-float>
      <svg key={id} viewBox="0 0 140 70" className="h-16 w-32 shrink-0" role="img" aria-label={m.label}>
        {m.kind === "roll" ? (
          <>
            <rect x="40" y="6" width="60" height="58" className="fill-none stroke-[var(--muted-foreground)]" strokeWidth="1.5" />
            <rect x="42" y="8" width="56" height="54" className={`door-leaf door-roll ${leaf}`} />
          </>
        ) : (
          <>
            <line x1="6" y1="40" x2="40" y2="40" className="stroke-[var(--foreground)]" strokeWidth="4" />
            <line x1="100" y1="40" x2="134" y2="40" className="stroke-[var(--foreground)]" strokeWidth="4" />
            {m.kind === "hinge" && <rect x="40" y="37" width="60" height="6" className={`door-leaf door-swing ${leaf}`} />}
            {m.kind === "double-swing" && <><rect x="40" y="37" width="30" height="6" className={`door-leaf door-swing ${leaf}`} /><rect x="70" y="37" width="30" height="6" className={`door-leaf door-swing-2 ${leaf}`} /></>}
            {m.kind === "slide" && <rect x="40" y="31" width="62" height="6" className={`door-leaf door-slide ${leaf}`} />}
            {m.kind === "bi-slide" && <><rect x="40" y="31" width="31" height="6" className={`door-leaf door-slide ${leaf}`} /><rect x="69" y="31" width="31" height="6" className={`door-leaf door-slide-2 ${leaf}`} /></>}
          </>
        )}
      </svg>
      <figcaption className="text-sm text-muted-foreground"><span className="block text-[10px] font-bold uppercase tracking-wider text-navy">How it opens</span>{m.label}</figcaption>
    </figure>
  );
}

function DoorSelector() {
  const [sel, setSel] = useState(0);
  useEffect(() => {
    const fromHash = () => {
      const i = DOORS.findIndex((d) => d.id === window.location.hash.slice(1));
      if (i >= 0) setSel(i);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  const d = DOORS[sel]!;
  const photo = DOOR_PHOTOS[d.id];
  const choose = (i: number) => {
    setSel(i);
    history.replaceState(history.state, "", `#${DOORS[i]!.id}`);
  };
  return (
    <div className="mt-8">
      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6" aria-label="Choose a door">
        {DOORS.map((x, i) => (
          <li key={x.id} id={x.id} data-enquiry-explicit data-enquiry-service="technical" data-enquiry-item={x.id} className="scroll-mt-24">
            <button type="button" aria-pressed={i === sel} aria-controls="door-detail" onClick={() => choose(i)} className="choice-row group flex h-full w-full flex-col items-center gap-1.5 rounded-md border border-border bg-background p-2 text-center hover:border-primary aria-pressed:border-primary aria-pressed:ring-2 aria-pressed:ring-primary">
              {DOOR_PHOTOS[x.id] && <img src={DOOR_PHOTOS[x.id]!.src} alt="" loading="lazy" decoding="async" className="h-20 w-full object-contain sm:h-24" />}
              <span className="text-xs font-semibold leading-tight group-aria-pressed:text-primary sm:text-sm">{x.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <article id="door-detail" key={d.id} data-enquiry-explicit data-enquiry-service="technical" data-enquiry-item={d.id} aria-live="polite" className="need-diagram mt-5 grid gap-6 rounded-lg border border-border bg-background p-5 sm:p-6 md:grid-cols-[minmax(0,2fr)_3fr]">
        {photo && (
          <figure>
            <img src={photo.src} alt={photo.alt} decoding="async" className="h-56 w-full rounded-md bg-surface object-contain sm:h-72 md:h-96" />
            <figcaption className="mt-1 text-xs text-muted-foreground">{photo.caption}</figcaption>
          </figure>
        )}
        <div className="flex flex-col">
          <h3 className="text-2xl font-bold tracking-tight">{d.name} door{d.code ? <span className="ml-2 text-base font-semibold text-muted-foreground">{d.code}</span> : null}</h3>
          <p className="mt-1 text-primary">{d.use}</p>
          <dl className="mt-5 grid gap-3 text-sm">
            <div className="grid grid-cols-[7rem_1fr] gap-2"><dt className="text-muted-foreground">Clear opening</dt><dd className="font-semibold">{d.opening}</dd></div>
            <div className="grid grid-cols-[7rem_1fr] gap-2"><dt className="text-muted-foreground">Leaf thickness</dt><dd className="font-semibold">{d.leaf}</dd></div>
            <div className="grid grid-cols-[7rem_1fr] gap-2"><dt className="text-muted-foreground">Facing</dt><dd>{d.facing}</dd></div>
          </dl>
          <DoorMotion id={d.id} />
          <ul className="mt-5 grid gap-1.5 border-t border-border pt-4 text-sm text-muted-foreground">
            {d.features.map((f) => <li key={f} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden />{f}</li>)}
          </ul>
          <div className="mt-auto pt-5">
            <p className="text-sm text-muted-foreground">To quote, we need the opening width and height, how many doors, and the room temperature.</p>
            <EnquireLink ctx={{ service: "technical", item: d.id }} className="mt-1">Request a quote<span className="sr-only"> for {techItem(d.id)!.quote}</span></EnquireLink>
          </div>
        </div>
      </article>
      <p className="mt-4 text-sm"><a href="#other-doors" className="font-semibold text-primary hover:underline">Hatch, glass and double hinged doors, and windows</a></p>
    </div>
  );
}

function Technical() {
  return (
    <SiteLayout>
      <section className="border-b border-border">
        <Container className="py-10 lg:py-14">
          <SectionHead as="h1" eyebrow="Technical specifications" title="Find the right door, panel or window." intro={<><p>Choose a product to see sizes, finishes and installation options.</p><p className="mt-2 text-sm">Figures are as published for each product; we make panels in our own plant and confirm the specification for your job.</p></>} />
          <OnThisPage links={SECTIONS} />
        </Container>
      </section>

      <section id="panels" data-enquiry-service="technical" data-enquiry-item="panels" className="scroll-mt-20 py-14">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHead title="Polyurethane panels" intro={<p>Modular panels, foamed in place and cam-locked together on site, so a room is sized to the space you have.</p>} />
            <CaptionedPhoto image={IMG.agilitic} className="mt-8 aspect-[4/3]" />
          </div>
          <div>
            <Spec rows={PANEL_SPECS.filter(([k]) => PANEL_COMMON.includes(k))} />
            <Disclosure id="panel-schedule" summary={<span className="font-semibold">Full panel material schedule</span>} className="mt-4" triggerClassName="min-h-12 rounded-md border border-border px-4 hover:border-primary" panelClassName="pt-2">
              <Spec rows={PANEL_SPECS.filter(([k]) => !PANEL_COMMON.includes(k))} />
            </Disclosure>
            <h3 className="mt-8 font-bold">Designed for</h3>
            <p className="mt-2 text-sm text-muted-foreground">{PANEL_USES.join(" · ")}</p>
            <EnquireLink ctx={{ service: "technical", item: "panels" }} className="mt-4">Ask about insulated panels</EnquireLink>
          </div>
        </Container>
      </section>

      <section id="doors" className="scroll-mt-20 border-y border-border bg-surface py-14">
        <Container>
          <SectionHead title="Cold room doors" intro={DOOR_NOTE} />
          <DoorSelector />
          <p className="mt-6 text-sm text-muted-foreground">Door leaves are polyurethane-insulated. Sizes above are the largest published for each model; we make doors to suit the opening.</p>
        </Container>
      </section>

      <section id="other-doors" className="scroll-mt-20 py-14">
        <Container>
          <SectionHead title="Other doors and windows" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DOOR_VARIANTS.map((v) => (
              <div key={v.id} id={v.id} data-enquiry-explicit data-enquiry-service="technical" data-enquiry-item={v.id} className="scroll-mt-24 flex flex-col rounded-lg border border-border p-5">
                <h3 className="font-bold">{v.name}</h3>
                <p className="mt-1 flex-1 text-sm text-muted-foreground">{v.d}</p>
                <EnquireLink ctx={{ service: "technical", item: v.id }} className="mt-2 text-sm">{VARIANT_ASK[v.id]}</EnquireLink>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="clean-room-panels" data-enquiry-service="technical" data-enquiry-item="clean-room-panels" className="scroll-mt-20 border-t border-border bg-surface py-14">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <SectionHead title="Clean-room panel options" intro="For clean rooms and hygienic enclosures, panels come with wider finish, ceiling and coving options." />
          <div>
            <Spec rows={CLEAN_ROOM_PANEL_OPTIONS} />
            <EnquireLink ctx={{ service: "technical", item: "clean-room-panels" }} className="mt-4">Ask about clean-room panels</EnquireLink>
          </div>
        </Container>
      </section>

      <EnquiryBand ctx={{ service: "technical" }} title="Need a specification for a job?" body="Tell us the product, its size and where it will be used." cta="Ask for a specification" />
    </SiteLayout>
  );
}
