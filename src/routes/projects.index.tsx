import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { ArrowRight, X } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { Container, EnquireLink, EnquiryBand, OnThisPage, SectionHead } from "@/components/site/blocks";
import { APPLICATIONS, AVIATION_REFERENCES, GALLERY_GROUPS, IMG, PROJECTS, projectById, SERVICES } from "@/components/site/content";
import { pageHead } from "@/components/site/seo";
import { Gallery } from "@/components/site/Gallery";
import { Disclosure } from "@/components/site/Disclosure";
import { SECTION_PHOTOS, CASE_PHOTOS } from "@/components/site/wb-media";
import { ScaleGraphic } from "@/components/site/ScaleGraphic";
import type { Project } from "@/components/site/content";

export const Route = createFileRoute("/projects/")({
  head: () =>
    pageHead({
      title: "Cold Room & Cold Store Projects | Wong Brothers Refrigeration",
      description: "Case studies and project galleries from Wong Brothers Refrigeration: mobile-rack and ASRS cold stores, the KLIA flight kitchen, a 46,000 m³ warehouse, blast freezers and restaurant walk-ins.",
      path: "/projects",
      image: IMG.havi.src,
    }),
  component: Projects,
});

const SECTIONS = [
  { id: "cases", label: "Case studies" },
  { id: "galleries", label: "Photos by client" },
  { id: "aviation", label: "Aviation" },
];

const typeLabel = (k: string) => SERVICES.find((s) => s.key === k)?.label;
const appLabel = (k: string | undefined) => APPLICATIONS.find((a) => a.key === k)?.label;
const CAPACITY: Record<string, string> = {
  "gold-cold-mobile-rack": "4,000 pallet positions",
  "nitto-denko-asrs": "1,300 pallet positions",
  "davids-distribution-warehouse": "46,000 m³ warehouse",
  "klia-flight-kitchen": "More than 50 cold rooms",
  "kg-pastry-cold-store": "7,100 m³ frozen store",
  "maldives-food-processing": "1,000 tonnes of frozen storage",
};
const temperature = (id: string) => projectById(id)!.schedule.find(([k]) => /temperature/i.test(k) && !/target/i.test(k))?.[1] ?? "Not published";
const FEATURED = ["klia-flight-kitchen", "gold-cold-mobile-rack"];

// Earlier versions of this page linked to #<project-id>; send those links to the case page.
function useOldCaseAnchors() {
  const navigate = useNavigate();
  useEffect(() => {
    const go = () => {
      const id = window.location.hash.slice(1);
      if (projectById(id)) void navigate({ to: "/projects/$projectId", params: { projectId: id }, replace: true });
      else if (id === "warehouses" || id === "systems" || id === "food-processing" || id === "featured") void navigate({ to: "/projects", hash: "cases", replace: true });
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, [navigate]);
}

function CaseCard({ p, large = false }: { p: Project; large?: boolean }) {
  const photos = CASE_PHOTOS[p.id] ?? [];
  const photo = photos[0];
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-border bg-background">
      {large && photos.length > 1 ? (
        // Portrait pairs stay whole rather than being cropped to a landscape box.
        <div className="grid aspect-[4/3] grid-cols-2 gap-1 bg-surface">
          {photos.map((x) => <img key={x.src} src={x.src} alt={x.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />)}
        </div>
      ) : photo ? (
        <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className={`w-full object-cover ${large ? "aspect-[4/3]" : "aspect-[16/9]"}`} />
      ) : (
        <div className={`flex items-end bg-navy p-5 text-navy-foreground ${large ? "aspect-[4/3]" : "aspect-[16/9]"}`}>
          <p><span className="block whitespace-nowrap text-4xl font-bold tracking-tight">{p.figure[0]}</span><span className="text-sm text-navy-muted">{p.figure[1]}</span></p>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{appLabel(p.application)}</p>
        <h3 className={`mt-2 font-bold tracking-tight ${large ? "text-2xl" : "text-xl"}`}>
          <Link to="/projects/$projectId" params={{ projectId: p.id }} className="hover:text-primary">{p.title}</Link>
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{p.client} · {p.place}{p.when ? ` · ${p.when}` : ""}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed">{p.summary}</p>
        <div className="mt-4 flex flex-wrap gap-x-5">
          <Link to="/projects/$projectId" params={{ projectId: p.id }} className="inline-flex min-h-11 items-center gap-1 font-semibold hover:text-primary">View project<span className="sr-only">: {p.title}</span> <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </div>
      </div>
    </article>
  );
}

/** One client gallery at a time, chosen from the covers. Each group keeps its own #id, so old links still open it. */
function ClientGalleries() {
  const hash = useRouterState({ select: (s) => s.location.hash });
  // The server never sees the #fragment, so pick the group after hydration to keep both renders identical.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const active = mounted ? GALLERY_GROUPS.find((g) => g.id === hash) : undefined;
  const panel = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const last = useRef<string | null>(null);
  // One destination: the open gallery's heading, below the fixed header, with focus on it. The browser's own
  // fragment scroll (to the cover) is overridden once the panel exists. Closing returns focus to the cover.
  useEffect(() => {
    if (active) {
      last.current = active.id;
      const go = () => { panel.current?.scrollIntoView({ block: "start", behavior: "instant" }); heading.current?.focus({ preventScroll: true }); };
      go();
      const t = window.setTimeout(go, 80);
      return () => window.clearTimeout(t);
    }
    if (mounted && last.current) {
      const cover = document.querySelector<HTMLAnchorElement>(`#${last.current} a`);
      last.current = null;
      cover?.scrollIntoView({ block: "center" });
      cover?.focus({ preventScroll: true });
    }
    return undefined;
  }, [active, mounted]);
  return (
    <>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {GALLERY_GROUPS.map((g) => (
          <li key={g.id} id={g.id} className="scroll-mt-24">
            <Link to="/projects" hash={g.id} hashScrollIntoView={false} resetScroll={false} aria-current={active?.id === g.id ? "true" : undefined} className="group block overflow-hidden rounded-lg border border-border bg-background hover:border-primary aria-[current=true]:border-primary aria-[current=true]:ring-2 aria-[current=true]:ring-primary">
              <img src={g.photos[0]!.src} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
              <span className="block p-3">
                <span className="block text-sm font-bold leading-snug [overflow-wrap:anywhere] hyphens-auto group-hover:text-primary">{g.label}</span>
                <span className="block text-xs text-muted-foreground">{g.photos.length} photos</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {active && (
        <div ref={panel} className="mt-8 scroll-mt-20 rounded-lg border border-border bg-background p-5 sm:p-6" data-enquiry-service={active.app ? APPLICATIONS.find((a) => a.key === active.app)!.service : undefined} data-enquiry-application={active.app}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 ref={heading} tabIndex={-1} className="text-xl font-bold tracking-tight outline-none">{active.label}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{active.photos.length} photos{active.note ? `. ${active.note}` : ""}</p>
            </div>
            <Link to="/projects" hash="galleries" hashScrollIntoView={false} resetScroll={false} className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-md border border-border px-3 text-sm font-semibold hover:border-primary hover:text-primary"><X className="h-4 w-4" aria-hidden /> Close</Link>
          </div>
          <div className="mt-5 max-w-3xl"><Gallery key={active.id} photos={active.photos} label={`${active.label}: project photos`} /></div>
          {active.app && (
            <div className="mt-4 flex flex-wrap gap-x-6">
              <EnquireLink ctx={{ service: APPLICATIONS.find((a) => a.key === active.app)!.service, application: active.app }}>Ask about {appLabel(active.app)!.toLowerCase()}</EnquireLink>
              <Link to="/applications" hash={active.app} className="inline-flex min-h-11 items-center gap-1 font-semibold hover:text-primary">More on {appLabel(active.app)!.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          )}
        </div>
      )}
    </>
  );
}

const INDEX: Record<string, { name: string; label: string; fact: string; caption: string; portrait?: boolean }> = {
  "nitto-denko-asrs": { name: "Nitto Denko", label: "Automated cold store", fact: "1,300 pallets", caption: "Inside, an automated crane reaches every pallet in the tall racks; outside, the 21.9 m building, 2004.", portrait: true },
  "davids-distribution-warehouse": { name: "David's Distribution", label: "Turnkey warehouse", fact: "46,000 m³", caption: "Floor plan drawn to scale: 135 m × 36 m, 9.5 m high." },
  "kg-pastry-cold-store": { name: "KG Pastry", label: "Frozen store", fact: "−20 °C", caption: "The parallel screw compressor rack." },
  "maldives-food-processing": { name: "Maldives", label: "Tuna processing", fact: "Running in five months", caption: "Refrigeration plant on the island." },
};


/** Four further projects: one selected photo, four directly linked rows. Focus or pointer previews; no cycling. */
function CaseIndex({ rest }: { rest: Project[] }) {
  const [active, setActive] = useState(0);
  const cur = rest[active]!;
  const media = (p: Project, i: number) => {
    const on = i === active;
    const photo = CASE_PHOTOS[p.id]?.[0];
    if (!photo) return <div key={p.id} data-active={on || undefined} aria-hidden={!on || undefined} className="absolute inset-0 transition-opacity duration-300" style={{ opacity: on ? 1 : 0 }}><ScaleGraphic /></div>;
    if (INDEX[p.id]?.portrait) {
      // Tall subject: the aisle leads, the exterior sits beside it, both uncropped in height.
      const pair = [...(CASE_PHOTOS[p.id] ?? [])].reverse();
      return (
        <div key={p.id} data-active={on || undefined} aria-hidden={!on || undefined} className="absolute inset-0 grid grid-cols-2 gap-1 bg-surface transition-opacity duration-300" style={{ opacity: on ? 1 : 0 }}>
          {pair.map((x) => <img key={x.src} src={x.src} alt={on ? x.alt : ""} loading="lazy" decoding="async" className="static! h-full w-full object-cover opacity-100!" />)}
        </div>
      );
    }
    return <img key={p.id} src={photo.src} alt={on ? photo.alt : ""} aria-hidden={!on || undefined} data-active={on || undefined} loading="lazy" decoding="async" />;
  };
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="lg:order-2">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">More projects</h2>
        <ul className="mt-5 border-t border-border">
          {rest.map((p, i) => (
            <li key={p.id} className="border-b border-border">
              <Link to="/projects/$projectId" params={{ projectId: p.id }} data-active={i === active || undefined} onFocus={() => setActive(i)} onMouseMove={(e) => { if (e.movementX || e.movementY) setActive(i); }} className="choice-row group relative grid min-h-16 grid-cols-[1fr_auto] items-center gap-x-4 py-4 pl-4 pr-1">
                <span className="choice-mark absolute left-0 top-3 bottom-3 w-1 rounded-full bg-primary" aria-hidden />
                <span>
                  <span className="block font-bold leading-snug">{INDEX[p.id]?.name} · {INDEX[p.id]?.label}</span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">{INDEX[p.id]?.fact}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">View project<span className="sr-only">: {INDEX[p.id]?.name}, {INDEX[p.id]?.label}</span> <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <figure className="order-first lg:order-1">
        <div className="media-stack aspect-[16/10] rounded-lg bg-navy lg:aspect-[4/3]">{rest.map(media)}</div>
        <figcaption className="media-caption mt-3 text-sm text-muted-foreground" aria-live="polite">{INDEX[cur.id]?.caption}</figcaption>
      </figure>
    </div>
  );
}

/** The six projects side by side: a table on wide screens, label/value cards on phones so no column is cut off. */
function CompareSix() {
  return (
    <>
      <ul className="grid gap-3 md:hidden">
        {PROJECTS.map((p) => (
          <li key={p.id} className="rounded-md border border-border p-4 text-sm">
            <Link to="/projects/$projectId" params={{ projectId: p.id }} className="font-semibold text-primary hover:underline">{p.client}</Link>
            <dl className="mt-2 grid grid-cols-[6.5rem_1fr] gap-x-3 gap-y-1">
              <dt className="text-muted-foreground">Type</dt><dd>{typeLabel(p.type)}</dd>
              <dt className="text-muted-foreground">Capacity or scope</dt><dd>{CAPACITY[p.id]}</dd>
              <dt className="text-muted-foreground">Temperature range</dt><dd>{temperature(p.id)}</dd>
              <dt className="text-muted-foreground">Date</dt><dd>{p.when?.replace(/^(Completed|Operational) /, "") ?? "Not dated"}</dd>
            </dl>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-x-auto rounded-md border border-border md:block">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Six Wong Brothers projects compared by type, capacity or scope, temperature range and date</caption>
          <thead className="border-b border-border bg-surface text-xs uppercase tracking-[0.1em] text-muted-foreground">
            <tr><th scope="col" className="px-3 py-2">Project</th><th scope="col" className="px-3 py-2">Type</th><th scope="col" className="px-3 py-2">Capacity or scope</th><th scope="col" className="px-3 py-2">Temperature range</th><th scope="col" className="px-3 py-2">Date</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {PROJECTS.map((p) => (
              <tr key={p.id}>
                <th scope="row" className="px-3 py-2 font-semibold"><Link to="/projects/$projectId" params={{ projectId: p.id }} className="text-primary hover:underline">{p.client}</Link></th>
                <td className="px-3 py-2">{typeLabel(p.type)}</td>
                <td className="px-3 py-2">{CAPACITY[p.id]}</td>
                <td className="px-3 py-2">{temperature(p.id)}</td>
                <td className="px-3 py-2">{p.when?.replace(/^(Completed|Operational) /, "") ?? "Not dated"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Projects() {
  useOldCaseAnchors();
  const featured = FEATURED.map((id) => projectById(id)!);
  const rest = PROJECTS.filter((p) => !FEATURED.includes(p.id));
  return (
    <SiteLayout>
      <section className="border-b border-border">
        <Container className="py-10 lg:py-14">
          <SectionHead as="h1" eyebrow="Projects" title="Find a project like yours." intro={<p>Compare a busy kitchen, a production line and a warehouse by what each team needed to do.</p>} />
          <OnThisPage links={SECTIONS} />
        </Container>
      </section>

      <section id="cases" className="scroll-mt-20 py-12">
        <Container>
          <h2 className="sr-only">Case studies</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {featured.map((p) => <CaseCard key={p.id} p={p} large />)}
          </div>
          <div id="more-projects" className="mt-14 scroll-mt-24">
            <CaseIndex rest={rest} />
          </div>
          <Disclosure id="compare" summary={<span className="font-semibold">Compare all six projects</span>} className="mt-8" triggerClassName="min-h-12 rounded-md border border-border px-4 hover:border-primary" panelClassName="pt-4">
            <CompareSix />
          </Disclosure>
          <Link to="/specialist" hash="indoor-snow" className="group mt-10 grid overflow-hidden rounded-lg border border-border hover:border-primary sm:grid-cols-[minmax(0,2fr)_3fr] sm:items-center">
            <img src={SECTION_PHOTOS.snow[1]!.src} alt={SECTION_PHOTOS.snow[1]!.alt} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover sm:aspect-[4/3]" />
            <span className="block p-5 sm:p-6">
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-primary">Specialist work</span>
              <span className="mt-1 flex items-center gap-2 text-2xl font-bold tracking-tight group-hover:text-primary">Indoor snow in Malaysia <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden /></span>
              <span className="mt-1 block text-muted-foreground">Four projects, from a research chamber to indoor ski slopes.</span>
            </span>
          </Link>
        </Container>
      </section>

      <section id="galleries" className="scroll-mt-20 border-t border-border bg-surface py-14">
        <Container>
          <SectionHead title="Photos by client" intro="Browse cold rooms, production spaces and loading bays by client. Choose one to open its photos." />
          <ClientGalleries />
        </Container>
      </section>

      <section id="aviation" className="scroll-mt-20 py-14">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <SectionHead title="Aviation and airline catering" intro="Our cold rooms and refrigeration have served Malaysia's airline catering and cargo operations since 1989." />
          <ol className="border-l-2 border-ice pl-6">
            {AVIATION_REFERENCES.map((a) => (
              <li key={a.name} className="relative pb-5 last:pb-0">
                <span className="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-primary" aria-hidden />
                <p className="text-sm font-bold text-primary">{a.year}</p>
                <p className="font-semibold">{a.name}</p>
                <p className="text-sm text-muted-foreground">{a.place}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <EnquiryBand title="Planning something similar?" body="Tell us which project is closest to yours and we'll start from there." />
    </SiteLayout>
  );
}
