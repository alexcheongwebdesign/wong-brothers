import { asset } from "@/lib/base";
import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { Container, EnquireLink, EnquiryBand, OnThisPage, PageIntro, ProjectLink, SectionHead } from "@/components/site/blocks";
import { COLD_ROOM_FAQ, IMG, projectById, ROOM_SIZES, ROOM_TYPES, SIZING_QUESTIONS } from "@/components/site/content";
import { pageHead } from "@/components/site/seo";
import { NeedDiagram } from "@/components/site/CoolingNeeds";

export const Route = createFileRoute("/cold-rooms")({
  head: () =>
    pageHead({
      title: "Custom Cold Rooms: Chiller, Freezer & Blast Freezer Rooms | Wong Brothers Refrigeration",
      description: "Walk-in chiller and freezer rooms, blast freezers, cooler boxes and cold stores, designed and built by Wong Brothers Refrigeration in Malaysia for kitchens, food processors and distributors.",
      path: "/cold-rooms",
      image: IMG.burgerKing.src,
    }),
  component: ColdRooms,
});

// Old wongbros.com/type-of-cold-rooms.html#… anchors and the earlier #warehouses section now live elsewhere.
// The server redirects the page; the browser keeps the #fragment, which is resolved here.
const LEGACY_HASH: Record<string, { to: string; hash?: string; params?: Record<string, string> }> = {
  warehouses: { to: "/warehouses" },
  "refrigerated-warehouse": { to: "/warehouses" },
  "mobile-rack-cold-store": { to: "/warehouses", hash: "mobile-racking" },
  "Mobile-rack-cold-store": { to: "/warehouses", hash: "mobile-racking" },
  "asrs-cold-store": { to: "/warehouses", hash: "asrs" },
  "indoor-snow": { to: "/specialist", hash: "indoor-snow" },
  "clean-room": { to: "/specialist", hash: "clean-rooms" },
  "flight-kitchen": { to: "/applications", hash: "catering" },
  "food-processing": { to: "/applications", hash: "processing" },
  "quick-service-restaurant": { to: "/applications", hash: "restaurant" },
  "cold-store": { to: "/projects/$projectId", params: { projectId: "kg-pastry-cold-store" } },
  "panels-and-doors": { to: "/technical" },
};

const ROOM_VISUAL: Record<string, { src: string; alt: string; key: string }> = {
  "chiller-rooms": { src: asset("/images/wb/gallery/mcd/img20141203wa0008.jpg"), alt: "Inside a walk-in chiller room: evaporator above empty wire shelving, for MCD", key: "Fresh food kept cold, above freezing" },
  "freezer-rooms": { src: asset("/images/choose-cold-room-mcd.jpg"), alt: "Walk-in room stacked with cartons of frozen fries under a ceiling evaporator, for MCD", key: "Below freezing, steady" },
  "cold-stores": { src: asset("/images/work-2.jpg"), alt: "Cold store aisle with pallets on tall racking, HAVI Logistics", key: "Pallet-scale chilled or frozen storage" },
};

const ROOM_CHOICE: Record<string, { label: string; line: string; fast?: boolean }> = {
  "chiller-rooms": { label: "Keep food chilled", line: "Fresh produce and ingredients, above freezing" },
  "freezer-rooms": { label: "Hold frozen goods", line: "Stock that arrives already frozen" },
  "cold-stores": { label: "Store pallets", line: "Larger chilled or frozen rooms" },
  "blast-freezers": { label: "Cool a warm batch fast", line: "A production step, not storage", fast: true },
};
const ROOM_ASK: Record<string, string> = { "chiller-rooms": "a chiller room", "freezer-rooms": "a freezer room", "cold-stores": "a cold store", "blast-freezers": "blast freezing" };
const ROOM_ORDER = ["chiller-rooms", "freezer-rooms", "cold-stores", "blast-freezers"];

/** Four room uses. Phones: four compact choices, then one selected picture and explanation.
 *  Desktop: all four side by side for comparison. Each keeps its #id; a direct link selects it. */
function RoomChooser() {
  const [sel, setSel] = useState(0);
  useEffect(() => {
    const fromHash = () => { const i = ROOM_ORDER.indexOf(window.location.hash.slice(1)); if (i >= 0) setSel(i); };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  const rooms = ROOM_ORDER.map((id) => ROOM_TYPES.find((r) => r.id === id)!);
  const visual = (id: string, eager = false) =>
    id === "blast-freezers"
      ? <div className="aspect-[4/3] bg-surface p-3" data-avoid-float><NeedDiagram id="blast-freezing" /></div>
      : <img src={ROOM_VISUAL[id]!.src} alt={ROOM_VISUAL[id]!.alt} loading={eager ? "eager" : "lazy"} decoding="async" className="aspect-[4/3] w-full object-cover" />;
  const cur = rooms[sel]!;
  return (
    <div className="mt-8">
      <div className="hidden gap-4 text-xs font-semibold uppercase tracking-[0.14em] text-primary lg:grid lg:grid-cols-4">
        <p className="col-span-3">Store at a steady temperature</p><p>Bring temperature down fast</p>
      </div>
      <ul className="grid grid-cols-2 gap-2 lg:mt-3 lg:grid-cols-4 lg:gap-4" aria-label="Room uses">
        {rooms.map((r, i) => {
          const c = ROOM_CHOICE[r.id]!;
          return (
            <li key={r.id} id={r.id} data-enquiry-explicit data-enquiry-service="cold-room" data-enquiry-item={r.id} className={`scroll-mt-24 lg:overflow-hidden lg:rounded-lg lg:border ${c.fast ? "lg:border-2 lg:border-primary" : "lg:border-border"}`}>
              <button type="button" aria-pressed={i === sel} aria-controls="room-detail" onClick={() => { setSel(i); history.replaceState(history.state, "", `#${r.id}`); }} className={`flex h-full w-full flex-col rounded-md border p-3 text-left transition-colors lg:hidden ${i === sel ? "border-primary bg-ice-soft ring-2 ring-primary" : c.fast ? "border-primary/60 bg-background" : "border-border bg-background"}`}>
                <span className="font-bold leading-snug">{c.label}</span>
                <span className="mt-1 text-xs text-muted-foreground">{c.line}</span>
              </button>
              <div className="hidden lg:block">
                {visual(r.id)}
                <div className="p-4">
                  <p className="text-sm font-semibold text-primary">{c.label}</p>
                  <h3 className="mt-0.5 font-bold">{r.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{r.d}</p>
                  <div className="mt-2"><EnquireLink ctx={{ service: "cold-room", item: r.id }}>Ask about {ROOM_ASK[r.id]}</EnquireLink></div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div id="room-detail" className="mt-4 overflow-hidden rounded-lg border border-border lg:hidden" aria-live="polite" data-enquiry-explicit data-enquiry-service="cold-room" data-enquiry-item={cur.id}>
        <div className="room-fade" key={cur.id}>
          {visual(cur.id, true)}
          <div className="p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{ROOM_CHOICE[cur.id]!.fast ? "Bring temperature down fast" : "Store at a steady temperature"}</p>
            <h3 className="mt-1 text-lg font-bold">{cur.t}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{cur.d}</p>
            <div className="mt-2"><EnquireLink ctx={{ service: "cold-room", item: cur.id }}>Ask about {ROOM_ASK[cur.id]}</EnquireLink></div>
          </div>
        </div>
      </div>
    </div>
  );
}


function useLegacyHash() {
  const navigate = useNavigate();
  useEffect(() => {
    const target = LEGACY_HASH[window.location.hash.slice(1)];
    if (target) void navigate({ to: target.to, ...(target.hash ? { hash: target.hash } : {}), ...(target.params ? { params: target.params } : {}), replace: true } as never);
  }, [navigate]);
}

const SECTIONS = [
  { id: "room-types", label: "Room types" },
  { id: "sizes", label: "Sizes" },
  { id: "kitchens", label: "For kitchens" },
  { id: "choosing", label: "Choosing a room" },
  { id: "examples", label: "Examples" },
];

function ColdRooms() {
  useLegacyHash();
  return (
    <SiteLayout>
      <PageIntro
        eyebrow="Cold rooms"
        title="Which cold room fits your kitchen or store?"
        intro={<p>Start with what arrives at your door. Fresh produce, frozen cartons and a warm batch of food each need a different kind of cooling.</p>}
        image={IMG.burgerKing}
      >
        <OnThisPage links={SECTIONS} />
      </PageIntro>

      <section id="room-types" className="scroll-mt-24 py-14">
        <Container>
          <SectionHead title="Which room suits your stock?" intro={<p>Are you keeping stock at its current temperature or cooling a warm batch quickly? That choice affects the equipment you'll need.</p>} />
          <RoomChooser />
          <p className="mt-6 text-sm text-muted-foreground">
            Freezing as part of production? See <Link to="/refrigeration-systems" hash="blast-freezing" className="font-semibold text-primary hover:underline">blast freezing</Link> and the <Link to="/projects/$projectId" params={{ projectId: "maldives-food-processing" }} className="font-semibold text-primary hover:underline">Maldives tuna plant</Link>.
          </p>
        </Container>
      </section>

      <section id="sizes" className="scroll-mt-24 border-y border-border bg-surface py-14">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <SectionHead title="From cooler boxes to drive-in stores" intro={<p>Every room is made from our own modular panels, so it is sized to your space rather than to a catalogue.</p>} />
          <ul className="grid gap-4 sm:grid-cols-3">
            {ROOM_SIZES.map((r) => (
              <li key={r.t} className="rounded-lg border border-border bg-background p-5">
                <h3 className="font-bold">{r.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{r.d}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="kitchens" data-enquiry-service="cold-room" data-enquiry-application="restaurant" className="scroll-mt-24 py-14">
        <Container className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <SectionHead eyebrow="Restaurants and kitchens" title="Walk-ins for busy kitchens" intro={<p>Size a kitchen walk-in for your busiest day: how much stock you hold at peak, how often staff open the door during service, and the space you have for the room and its refrigeration unit.</p>} />
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <EnquireLink ctx={{ service: "cold-room", application: "restaurant" }}>Ask about a kitchen cold room</EnquireLink>
              <Link to="/applications" hash="restaurant" className="inline-flex min-h-11 items-center gap-1 font-semibold hover:text-primary">Restaurant examples <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          </div>
          <aside className="rounded-lg bg-surface p-6">
            <h3 className="font-bold">What helps us size a room</h3>
            <ul className="mt-3 grid gap-2.5">
              {SIZING_QUESTIONS.map((a) => (
                <li key={a} className="flex gap-3 text-sm"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />{a}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">Panel thickness or room volume alone can't tell us how much cooling a room needs, so these answers matter more than exact drawings.</p>
          </aside>
        </Container>
      </section>

      <section id="choosing" className="scroll-mt-24 border-t border-border bg-surface py-14">
        <Container className="max-w-3xl">
          <SectionHead title="Choosing a cold room" />
          <div className="mt-6 divide-y divide-border border-y border-border">
            {COLD_ROOM_FAQ.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold">
                  {f.q}
                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <p className="pb-4 text-muted-foreground">{f.a}{f.link && <> <Link to={f.link.to as "/technical"} hash={f.link.hash ?? ""} className="font-semibold text-primary hover:underline">{f.link.label}</Link></>}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Door sizes, panel thicknesses and finishes are in the <Link to="/technical" className="font-semibold text-primary hover:underline">technical specifications</Link>.
          </p>
        </Container>
      </section>

      <section id="examples" className="scroll-mt-24 py-14">
        <Container className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Cold room examples</h2>
            <div className="mt-3 border-b border-border">
              {["kg-pastry-cold-store", "maldives-food-processing", "klia-flight-kitchen"].map((id) => <ProjectLink key={id} p={projectById(id)!} />)}
            </div>
          </div>
          <div className="rounded-lg border border-border p-6">
            <h2 className="text-xl font-bold">Storing pallets at scale?</h2>
            <p className="mt-2 text-muted-foreground">Refrigerated warehouses, racking choices and the route from loading bay to dispatch have their own page.</p>
            <Link to="/warehouses" className="mt-4 inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline">Warehouses and cold chain <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
        </Container>
      </section>

      <EnquiryBand ctx={{ service: "cold-room" }} title="Planning a cold room?" body="Tell us what you'll store, roughly how much space you have and where the room will go." cta="Ask about a cold room" />
    </SiteLayout>
  );
}
