import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { CaptionedPhoto, Container, EnquireLink, EnquiryBand, OnThisPage, PageIntro, PhotoStrip, SectionHead } from "@/components/site/blocks";
import { SECTION_PHOTOS } from "@/components/site/wb-media";
import { RACKING_PLAN_LABEL, RackingSwitchPlan } from "@/components/site/Illustrations";
import { Reveal } from "@/components/home/Reveal";
import { COLD_CHAIN, GROUP_COMPANY, IMG, projectById, STORAGE_TYPES } from "@/components/site/content";
import { pageHead } from "@/components/site/seo";

type RackKind = "conventional" | "mobile-racking" | "asrs";

/** Three storage types as visible labels over one plan that rearranges itself; the chosen type's trade-off and
 *  our example sit beside it. Each type keeps its #id for old links. */
function RackingSwitcher() {
  const [sel, setSel] = useState(0);
  // Only a layout the visitor picked (or linked to) goes into the enquiry; the default view assumes nothing.
  const [picked, setPicked] = useState(false);
  useEffect(() => {
    const fromHash = () => { const i = STORAGE_TYPES.findIndex((t) => t.id === window.location.hash.slice(1)); if (i >= 0) { setSel(i); setPicked(true); } };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  const t = STORAGE_TYPES[sel]!;
  const ex = projectById(t.example)!;
  const choose = (i: number) => { setSel(i); setPicked(true); history.replaceState(history.state, "", `#${STORAGE_TYPES[i]!.id}`); };
  return (
    <div className="mt-8">
      <ul className="grid grid-cols-3 gap-2" aria-label="Choose a storage type">
        {STORAGE_TYPES.map((x, i) => (
          <li key={x.id} id={x.id} data-enquiry-explicit data-enquiry-service="warehouse" data-enquiry-item={x.id} className="scroll-mt-24">
            <button type="button" aria-pressed={i === sel} aria-controls="racking-detail" onClick={() => choose(i)} className="flex min-h-12 w-full items-center justify-center rounded-md border border-border bg-background px-2 text-center text-sm font-semibold hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground sm:text-base">{x.t.replace(" racking", "")}</button>
          </li>
        ))}
      </ul>
      <div id="racking-detail" className="mt-5 grid gap-6 rounded-lg border border-border bg-background p-5 sm:p-6 lg:grid-cols-[1.2fr_1fr] lg:items-center" data-enquiry-explicit data-enquiry-service="warehouse" {...(picked ? { "data-enquiry-item": t.id } : {})}>
        <figure className="rounded-md bg-surface p-3" data-avoid-float>
          <RackingSwitchPlan kind={t.id as RackKind} />
          <figcaption className="mt-2 text-sm text-muted-foreground"><span className="text-[10px] font-bold uppercase tracking-wider">Plan view</span><span className="block">{RACKING_PLAN_LABEL[t.id as RackKind]}</span></figcaption>
        </figure>
        <div key={t.id} className="need-diagram" aria-live="polite">
          <h3 className="text-2xl font-bold tracking-tight">{t.t}</h3>
          <p className="mt-1 font-semibold text-primary">Best for: {t.best}</p>
          <p className="mt-3 text-muted-foreground">{t.d}</p>
          <Link to="/projects/$projectId" params={{ projectId: ex.id }} className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4 hover:text-primary">
            <span>
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-primary">Our example</span>
              <span className="block font-semibold">{ex.client} · {ex.figure[0]} {ex.figure[1]}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
          <div className="mt-3 flex flex-wrap gap-x-6">
            <EnquireLink ctx={{ service: "warehouse", ...(picked ? { item: t.id } : {}) }}>{picked ? `Ask about ${t.t.toLowerCase().replace("automated (asrs)", "an automated (ASRS) store")}` : "Ask which storage suits your pallets"}</EnquireLink>
            <EnquireLink ctx={{ service: "warehouse", application: "distribution", project: ex.id }}>Plan a similar project</EnquireLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/warehouses")({
  head: () =>
    pageHead({
      title: "Refrigerated Warehouses & Cold Stores | Wong Brothers Refrigeration",
      description: "Refrigerated warehouses and cold stores with conventional, mobile or automated (ASRS) racking, from loading bay to dispatch. Built by Wong Brothers Refrigeration in Malaysia.",
      path: "/warehouses",
      image: IMG.goldColdDock.src,
    }),
  component: Warehouses,
});

const SECTIONS = [
  { id: "cold-chain", label: "Loading bay to dispatch" },
  { id: "racking", label: "Racking choices" },
  { id: "cases", label: "Warehouse projects" },
  { id: "scope", label: "What we build" },
];

const OTHER_REFERENCES = [
  { name: "Havi Logistics (M) Sdn Bhd", image: IMG.havi },
  { name: "Gold Cold Logistic Sdn Bhd, 2004", image: IMG.goldColdBuilding },
  { name: "Agilitic Logistic, October 2011", image: IMG.agilitic },
];

function Warehouses() {
  const cases = ["gold-cold-mobile-rack", "nitto-denko-asrs", "davids-distribution-warehouse"].map((id) => projectById(id)!);
  return (
    <SiteLayout>
      <PageIntro
        eyebrow="Warehouses and cold chain"
        title="Keep stock cold from delivery to dispatch."
        intro={<p>Wong Brothers designs and builds refrigerated warehouses and cold stores. Plan where pallets wait while your team checks an order alongside the freezer, so goods spend less time in warm air.</p>}
        image={IMG.goldColdDock}
      >
        <OnThisPage links={SECTIONS} />
      </PageIntro>

      <section id="cold-chain" className="scroll-mt-24 py-14">
        <Container>
          <SectionHead title="From loading bay to dispatch" intro="Each stage needs its own temperature and doors. Planning them together keeps warm air out of the store." />
          <Reveal className="mt-10">
            <ol className="steps-line grid gap-6 md:grid-cols-4">
              {COLD_CHAIN.map((c, i) => (
                <li key={c.t} className="flex gap-4 md:flex-col md:gap-3">
                  <span className="step-number flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span>
                  <div>
                    <p className="font-semibold">{c.t}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <section id="racking" className="scroll-mt-24 border-y border-border bg-surface py-14">
        <Container>
          <SectionHead title="Compare ways to store pallets" intro="Do you need quick access to every pallet, more space for stock or automated picking? We have built cold stores with all three." />
          <RackingSwitcher />
        </Container>
      </section>

      <section id="cases" className="scroll-mt-24 py-14">
        <Container>
          <SectionHead title="Warehouse projects" />
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {cases.map((p) => (
              <article key={p.id} className="flex flex-col rounded-lg border border-border p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{p.place}{p.when ? ` · ${p.when.replace(/^Completed /, "")}` : ""}</p>
                <h3 className="mt-2 text-xl font-bold">{p.client.replace(/ \(M\)| Sdn Bhd/g, "")}</h3>
                <p className="mt-3"><span className="block whitespace-nowrap text-3xl font-bold tracking-tight text-navy">{p.figure[0]}</span><span className="mt-0.5 block text-sm text-muted-foreground">{p.figure[1]}</span></p>
                <p className="mt-3 flex-1 text-sm text-muted-foreground">{p.summary}</p>
                <div className="mt-5 flex flex-wrap gap-x-5">
                  <Link to="/projects/$projectId" params={{ projectId: p.id }} className="inline-flex min-h-11 items-center gap-1 font-semibold hover:text-primary">View project<span className="sr-only">: {p.client}</span> <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                </div>
              </article>
            ))}
          </div>

          <h3 className="mt-14 text-lg font-bold">More warehouse work in our project galleries</h3>
          <div className="mt-5 grid gap-6 md:grid-cols-3">
            {OTHER_REFERENCES.map((r) => (
              <div key={r.name}>
                <CaptionedPhoto image={r.image} className="aspect-[4/3]" />
              </div>
            ))}
          </div>
          <PhotoStrip photos={SECTION_PHOTOS.warehouse} className="mt-8" />
          <p className="mt-4 text-sm text-muted-foreground">More galleries: <Link to="/projects" hash="litt-tatt" className="font-semibold text-primary hover:underline">Litt Tatt Enterprise</Link> · <Link to="/projects" hash="thai-chia" className="font-semibold text-primary hover:underline">Thai Chia Marketing</Link> · <Link to="/projects" hash="galleries" className="font-semibold text-primary hover:underline">all project galleries</Link></p>
        </Container>
      </section>

      <section id="scope" className="scroll-mt-24 border-t border-border bg-surface py-14">
        <Container className="max-w-3xl">
          <SectionHead title="What we build, and what we don't" />
          <p className="mt-4 text-muted-foreground">We build the facility: insulated rooms and ante rooms, doors and loading openings, floor insulation, refrigeration plant and controls, and on turnkey jobs the floor and electrical work too. Where racking or automation comes from another supplier, we build the cold store around it. Our work is the building and its refrigeration, not storage space or transport services.</p>
          <p className="mt-4 text-muted-foreground">Need refrigerated truck bodies? They're made by our group company, <a href={GROUP_COMPANY.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-2">{GROUP_COMPANY.name}</a>.</p>
        </Container>
      </section>

      <EnquiryBand ctx={{ service: "warehouse" }} title="Planning a cold store?" body="A rough pallet count, the temperature and the site location are enough to start." cta="Discuss a warehouse project" />
    </SiteLayout>
  );
}
