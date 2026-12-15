import { asset } from "@/lib/base";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { Container, EnquireLink, EnquiryBand, Photo, PrimaryLink, SecondaryLink } from "@/components/site/blocks";
import { Disclosure } from "@/components/site/Disclosure";
import { CASE_PHOTOS } from "@/components/site/wb-media";
import { APPLICATIONS, IMG, SAMPLE_BRANDS, STEPS } from "@/components/site/content";
import { pageHead } from "@/components/site/seo";
import { motionReduced } from "@/components/home/Reveal";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Cold Room Contractor in Malaysia | Wong Brothers Refrigeration",
      description: "Wong Brothers Refrigeration designs, builds and commissions custom cold rooms, refrigeration systems and refrigerated warehouses across Malaysia, from restaurant walk-ins to 46,000 m³ cold stores.",
      path: "/",
    }),
  component: Home,
});

const d = (ms: number) => ({ "--hero-delay": `${ms}ms` }) as CSSProperties;

const goldRack = CASE_PHOTOS["gold-cold-mobile-rack"]![1]!;
const PROOF = [
  { label: "A busy restaurant kitchen", t: "Burger King’s walk-in rooms", d: "During service, staff need quick access to both chilled ingredients and frozen stock.", img: IMG.burgerKing, cta: "See the kitchen installation", href: "/projects#burger-king" },
  { label: "A warehouse with 4,000 pallet spaces", t: "Gold Cold’s mobile racking", d: "The racks slide apart for picking, leaving more space for stock.", img: goldRack, cta: "See the warehouse", href: "/projects/gold-cold-mobile-rack" },
] as const;

const HANDOVER = [
  { t: "Plan the space", d: STEPS[0]!.d },
  { t: "Make the parts", d: STEPS[1]!.d },
  { t: "Fit the room and cooling", d: STEPS[2]!.d },
  { t: "Test before handover", d: "We test the system before handing it over, and can maintain it afterwards." },
];

function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || motionReduced()) return;
    hero.classList.add("hero-motion", "is-pending");
    const frame = requestAnimationFrame(() => {
      hero.classList.add("is-visible");
      hero.classList.remove("is-pending");
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <SiteLayout>
      {/* Opening */}
      <section className="relative isolate">
        <div className="panel-ribs" aria-hidden="true" />
        <Container className="grid gap-6 pt-6 pb-8 sm:pt-10 lg:grid-cols-[46fr_54fr] lg:items-center lg:gap-12 lg:py-12">
          <div ref={heroRef}>
            <p className="hero-item mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary" style={d(0)}>Custom cold rooms and refrigeration in Malaysia</p>
            <h1 className="hero-item text-[32px] font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-[56px]" style={d(0)}>
              Keep food fresh and{" "}
              <span className="relative isolate inline-block">
                orders moving.
                <svg className="panel-underline" viewBox="0 0 180 18" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M3 12 C45 3, 118 17, 177 7" pathLength="1" />
                </svg>
              </span>
            </h1>
            <p className="hero-item mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-5 sm:text-lg" style={d(80)}>
              From lunch service to the last dispatch, your cold room needs to handle your busiest day. Wong Brothers builds custom cold rooms across Malaysia and looks after the refrigeration once they’re running.
            </p>
            <div data-hero-actions className="hero-item mt-5 grid grid-cols-2 gap-3 sm:mt-7 sm:flex" style={d(160)}>
              <PrimaryLink to="/" hash="services" className="max-sm:px-3 max-sm:text-[15px]">Find the right solution</PrimaryLink>
              <SecondaryLink to="/projects" className="max-sm:px-3 max-sm:text-[15px]">See our projects</SecondaryLink>
            </div>
          </div>
          <Photo src={IMG.hero.src} alt={IMG.hero.alt} priority signature className="aspect-[16/9] sm:aspect-[16/10] lg:aspect-[4/3]" />
        </Container>
      </section>

      {/* First decision: four needs beside a real installation */}
      <section id="services" className="scroll-mt-20 border-t border-border py-12 lg:py-16">
        <Container>
          <NeedChooser />
        </Container>
      </section>

      {/* Proof: two businesses, two scales, two real photos */}
      <section id="work" className="scroll-mt-20 border-t border-border bg-surface py-14 lg:py-20">
        <Container>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">See how other businesses use their cold rooms</h2>
            <Link to="/projects" className="inline-flex min-h-11 items-center gap-1 font-semibold hover:text-primary">All projects <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-6">
            {PROOF.map((x) => (
              <a key={x.t} href={asset(x.href)} className="proof-card group flex flex-col">
                <div className="overflow-hidden rounded-lg bg-muted"><img src={x.img.src} alt={x.img.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" /></div>
                <div className="proof-text mt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{x.label}</p>
                  <h3 className="mt-1 text-2xl font-bold tracking-tight">{x.t}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{x.d}</p>
                  <span className="mt-3 inline-flex min-h-11 items-center gap-1 font-semibold text-primary">{x.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
                </div>
              </a>
            ))}
          </div>

          {(
            <div className="brand-strip mt-12 pt-6">
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-navy">Equipment brands</h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4" aria-label="Equipment brands">
                {SAMPLE_BRANDS.map((b) => <li key={b} className="text-xl font-bold tracking-tight text-foreground/80">{b}</li>)}
              </ul>
            </div>
          )}
        </Container>
      </section>

      {/* Reliability after installation */}
      <section className="border-t border-border py-14 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Who looks after the system once it’s installed?</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">The team that installs your refrigeration tests it before handover and can maintain it afterwards. If something changes, tell us what you’ve noticed.</p>
            <div className="mt-4 flex flex-wrap gap-x-6">
              <EnquireLink ctx={{ service: "support" }}>Ask about maintenance</EnquireLink>
            </div>
          </div>
          <div className="grid content-start gap-3">
            <Disclosure id="handover" summary="What happens from planning to handover?" triggerClassName="min-h-12 rounded-md border border-border px-4 hover:border-primary" panelClassName="pt-4">
              <ol className="steps-line grid gap-5 sm:grid-cols-2">
                {HANDOVER.map((x, i) => (
                  <li key={x.t} className="flex gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span>
                    <div><p className="font-semibold">{x.t}</p><p className="mt-0.5 text-sm text-muted-foreground">{x.d}</p></div>
                  </li>
                ))}
              </ol>
            </Disclosure>
            <Disclosure id="testing" summary="Testing and handover" triggerClassName="min-h-12 rounded-md border border-border px-4 hover:border-primary" panelClassName="pt-4">
              <p className="text-sm leading-relaxed text-muted-foreground">{STEPS[3]!.d}</p>
            </Disclosure>
          </div>
        </Container>
      </section>

      <EnquiryBand title="Tell us what you need to cool." body="Start with what you store or make and where your site is. Rough sizes are fine." />
    </SiteLayout>
  );
}

const NEEDS = [
  { to: "/cold-rooms", label: "Keep food chilled or frozen", d: "Walk-in cold rooms for kitchens and food businesses", img: { src: asset("/images/choose-cold-room-mcd.jpg"), alt: "Walk-in cold room with a ceiling evaporator above shelves and cartons of frozen stock" }, caption: "Walk-in cold room for MCD" },
  { to: "/warehouses", label: "Plan a refrigerated warehouse", d: "Refrigerated warehouses, from delivery to dispatch", img: { src: IMG.goldColdDock.src, alt: IMG.goldColdDock.alt }, caption: "Cold store loading bay, Gold Cold Logistic, 2004" },
  { to: "/refrigeration-systems", label: "Cool a production line or upgrade a system", d: "Refrigeration supply, installation and maintenance", img: { src: asset("/images/wb/sections/foodp.jpg"), alt: "Refrigeration compressors and pipework in an open-sided plant room" }, caption: "Refrigeration plant for a tuna processor, Maldives" },
  { to: "/specialist", label: "Control conditions in a specialist space", d: "Clean rooms, test chambers, indoor snow and outdoor equipment cabins", img: { src: asset("/images/choose-specialist-nestle.jpg"), alt: "Long clean production hall lined with white insulated panels" }, caption: "Clean-room hall, Nestlé Chembong, 2013" },
] as const;

/** Four needs as ruled links beside one large photo. Focus or a deliberate pointer move previews the matching
 *  work; a tap goes straight to the page. Industries sit in a dropdown underneath. */
function NeedChooser() {
  const [active, setActive] = useState(0);
  const [industryOpen, setIndustryOpen] = useState(false);
  const industryBtn = useRef<HTMLButtonElement>(null);
  const industryBox = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!industryOpen) return;
    const onKey = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") { setIndustryOpen(false); industryBtn.current?.focus(); } };
    const onDown = (e: PointerEvent) => { if (!industryBox.current?.contains(e.target as Node)) setIndustryOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, [industryOpen]);
  const need = NEEDS[active]!;
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-14">
      <div>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What are you planning?</h2>
        <ul className="mt-6 border-t border-border">
          {NEEDS.map((n, i) => (
            <li key={n.to} className="border-b border-border">
              <Link
                to={n.to}
                data-active={i === active || undefined}
                onFocus={() => setActive(i)}
                onMouseMove={(e) => { if (e.movementX || e.movementY) setActive(i); }}
                className="choice-row group relative flex min-h-16 items-center justify-between gap-4 py-4 pl-4 pr-1 hover:text-primary"
              >
                <span className="choice-mark absolute left-0 top-3 bottom-3 w-1 rounded-full bg-primary" aria-hidden />
                <span>
                  <span className="block text-lg font-bold leading-snug sm:text-xl">{n.label}</span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">{n.d}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
          <div ref={industryBox} className="relative">
            <button ref={industryBtn} type="button" aria-expanded={industryOpen} aria-controls="industry-list" onClick={() => setIndustryOpen((o) => !o)} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 font-semibold hover:border-primary hover:text-primary aria-expanded:border-primary aria-expanded:text-primary">
              Browse by industry <ChevronDown className="disclosure-chevron h-4 w-4" aria-hidden />
            </button>
            <div id="industry-list" className="disclosure-panel absolute left-0 bottom-full z-20 mb-2 w-[min(22rem,calc(100vw-2.5rem))] sm:bottom-auto sm:top-full sm:mb-0 sm:mt-2" data-open={industryOpen || undefined} inert={!industryOpen}>
              <div className="min-h-0 overflow-hidden">
                <ul className="rounded-lg border border-border bg-background p-1.5 shadow-lg">
                  {APPLICATIONS.map((a) => (
                    <li key={a.key}><Link to="/applications" hash={a.key} onClick={() => setIndustryOpen(false)} className="flex min-h-11 items-center justify-between gap-3 rounded-md px-3 font-semibold hover:bg-surface hover:text-primary">{a.label}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden /></Link></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <Link to="/technical" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-primary">Find door, panel or window specifications <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </div>
      </div>
      <figure className="flex flex-col">
        <div className="media-stack aspect-[4/3] rounded-lg bg-muted">
          {NEEDS.map((n, i) => <img key={n.to} src={n.img.src} alt={i === active ? n.img.alt : ""} aria-hidden={i !== active || undefined} data-active={i === active || undefined} loading="lazy" decoding="async" />)}
        </div>
        <figcaption className="media-caption mt-3 text-sm text-muted-foreground" aria-live="polite"><span className="font-semibold text-foreground">{need.label}.</span> {need.caption}</figcaption>
      </figure>
    </div>
  );
}
