import { asset } from "@/lib/base";
import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { Container, EnquireLink, EnquiryBand, OnThisPage, SectionHead } from "@/components/site/blocks";
import { APPLICATIONS, IMG, projectById, type AppKey, type SiteImage } from "@/components/site/content";
import { CASE_PHOTOS, SECTION_PHOTOS } from "@/components/site/wb-media";
import { pageHead } from "@/components/site/seo";

export const Route = createFileRoute("/applications")({
  head: () =>
    pageHead({
      title: "Cold Rooms by Industry: Restaurants, Catering, Food Processing | Wong Brothers Refrigeration",
      description: "Cold rooms and refrigeration for restaurants, airline catering, food processing, distribution, factories and specialist spaces, with Wong Brothers Refrigeration project examples.",
      path: "/applications",
      image: IMG.burgerKing.src,
    }),
  component: Applications,
});

type Block = { question: string; body: ReactNode; action: string; image?: SiteImage; photoLink?: { label: string; href: string }; cases?: string[]; example?: { label: string; line: string; to: string; hash: string }; links: { label: string; to: string; hash?: string }[] };

const BLOCKS: Record<AppKey, Block> = {
  restaurant: {
    question: "Need more cold storage for a restaurant or kitchen?",
    body: <><p>During a busy lunch service, your team needs to reach ingredients quickly. Plan chilled and frozen storage around deliveries, prep areas and how often staff open each door.</p><p className="mt-3 text-base">Kitchens usually need a walk-in chiller and a freezer, each with its own refrigeration unit. <Link to="/projects" hash="mcd" className="font-semibold text-primary hover:underline">View MCD kitchen photos</Link></p></>,
    action: "Plan a kitchen cold room",
    photoLink: { label: "See the kitchen installation", href: "/projects#burger-king" },
    image: IMG.burgerKing,
    links: [{ label: "Walk-ins for busy kitchens", to: "/cold-rooms", hash: "kitchens" }],
  },
  catering: {
    image: CASE_PHOTOS["klia-flight-kitchen"]![0]!,
    question: "Running a flight kitchen or central kitchen?",
    body: <p>Fruit, prepared meals and frozen stock need different temperatures. Separate rooms let your team store each one appropriately, while automatic records help with audits. At KLIA we built more than 50 cold rooms on one centralised system, with temperatures recorded automatically.</p>,
    action: "Plan a central kitchen",
    cases: ["klia-flight-kitchen"],
    links: [{ label: "Shared plant for many rooms", to: "/refrigeration-systems", hash: "system-types" }, { label: "Aviation references", to: "/projects", hash: "aviation" }],
  },
  processing: {
    image: CASE_PHOTOS["maldives-food-processing"]![0]!,
    question: "Freezing product as part of production?",
    body: <p>Batch weight and the time available decide whether you need rapid chilling or freezing before storage. In the Maldives we built the sorting, blast-freezing and frozen-storage facilities for a tuna processor on a remote island. For KG Pastry we built a frozen store that keeps running while one compressor is serviced.</p>,
    action: "Discuss batch cooling",
    cases: ["maldives-food-processing", "kg-pastry-cold-store"],
    links: [{ label: "Blast chilling and freezing", to: "/refrigeration-systems", hash: "blast-freezing" }],
  },
  distribution: {
    question: "Storing and moving pallets?",
    body: <p>The number of pallets, and which ones you pick most often, set the balance between storage space and quick access. We have built stores with conventional, mobile and automated racking, up to 46,000 m³.</p>,
    action: "Plan a warehouse",
    image: IMG.havi,
    cases: ["gold-cold-mobile-rack", "nitto-denko-asrs", "davids-distribution-warehouse"],
    links: [{ label: "Warehouses and cold chain", to: "/warehouses" }],
  },
  manufacturing: {
    image: SECTION_PHOTOS.chembong1998,
    question: "Cooling a production line or a factory?",
    body: <p>Tell us what gets hot as the line runs, whether a machine, a liquid or the product itself, and the temperature you need to hold. A water chiller can supply cold water to the equipment.</p>,
    action: "Discuss process cooling",
    example: { label: "Separate example: factory enclosure", line: "Nestlé sugar factory, Chembong, May 1998 · 7,000 m² enclosed in panels, up to 11.5 m high", to: "/specialist", hash: "chembong-1998" },
    links: [{ label: "Cool a production line", to: "/refrigeration-systems", hash: "process-cooling" }, { label: "Chilled water", to: "/refrigeration-systems", hash: "water-chillers" }, { label: "Clean rooms", to: "/specialist", hash: "clean-rooms" }],
  },
  specialist: {
    image: { src: asset("/images/choose-specialist-nestle.jpg"), alt: "Long clean production hall lined with white insulated panels", caption: "Clean-room hall, Nestlé Chembong, 2013", source: "wb-gallery" },
    question: "Building a controlled space that isn't a cold room?",
    body: <p>Tell us about the work inside, the conditions it needs and the space available. Our panels are used for clean rooms in the electronics, semiconductor, food and telecom industries. Wong Brothers’ four indoor snow projects in Malaysia include a research chamber in Shah Alam and three leisure attractions. We have also supplied outdoor telecom cabins to Malaysia's leading operators.</p>,
    action: "Plan a specialist space",
    links: [{ label: "Clean rooms", to: "/specialist", hash: "clean-rooms" }, { label: "Indoor snow", to: "/specialist", hash: "indoor-snow" }, { label: "All specialist work", to: "/specialist" }],
  },
};

function Applications() {
  return (
    <SiteLayout>
      <section className="border-b border-border">
        <Container className="py-10 lg:py-14">
          <SectionHead as="h1" eyebrow="By industry" title="What does a busy day look like for your team?" intro={<p>Choose your industry to see the storage, cooling and access decisions that matter for your work.</p>} />
          <OnThisPage links={APPLICATIONS.map((a) => ({ id: a.key, label: a.label }))} label="Industries" />
        </Container>
      </section>

      {APPLICATIONS.map((a, i) => {
        const b = BLOCKS[a.key];
        return (
          <section key={a.key} id={a.key} data-enquiry-service={a.service} data-enquiry-application={a.key} className={`scroll-mt-20 py-14 ${i % 2 ? "border-y border-border bg-surface" : ""}`}>
            <Container className={`grid gap-x-10 gap-y-6 ${b.image ? "lg:grid-cols-[1.2fr_1fr] lg:items-start" : ""}`}>
              <div className="max-w-3xl">
                <p className="app-accent text-xs font-semibold uppercase tracking-[0.16em] text-primary">{a.label}</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance">{b.question}</h2>
                <div className="mt-4 text-lg leading-relaxed text-muted-foreground">{b.body}</div>
              </div>
              {b.image && (
                <figure className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
                  {b.photoLink ? (
                    <a href={asset(b.photoLink.href)} className="group block">
                      <img src={b.image.src} alt={b.image.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover" />
                      <figcaption className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary">{b.photoLink.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></figcaption>
                    </a>
                  ) : (
                    <>
                      <img src={b.image.src} alt={b.image.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover" />
                      <figcaption className="mt-2 text-xs text-muted-foreground">{b.image.caption}</figcaption>
                    </>
                  )}
                </figure>
              )}
              <div className="max-w-3xl">
                {b.example && (
                  <Link to={b.example.to as "/specialist"} hash={b.example.hash} className="group flex items-center justify-between gap-4 border-y border-border py-3 hover:text-primary">
                    <span><span className="block font-semibold">{b.example.label}</span><span className="block text-sm text-muted-foreground">{b.example.line}</span></span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                  </Link>
                )}
                {b.cases && (
                  <ul className="border-b border-border">
                    {b.cases.map((id) => {
                      const p = projectById(id)!;
                      return (
                        <li key={id}>
                          <Link to="/projects/$projectId" params={{ projectId: id }} className="group flex items-center justify-between gap-4 border-t border-border py-3 hover:text-primary">
                            <span><span className="block font-semibold">{p.title}</span><span className="block text-sm text-muted-foreground">{p.client} · {p.figure[0]} {p.figure[1]}</span></span>
                            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
                  <EnquireLink ctx={{ service: a.service, application: a.key }}>{b.action}</EnquireLink>
                  {b.links.map((l) => (
                    <Link key={l.label} to={l.to} {...(l.hash ? { hash: l.hash } : {})} className="inline-flex min-h-11 items-center gap-1 font-semibold hover:text-primary">{l.label} <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                  ))}
                </div>
              </div>
            </Container>
          </section>
        );
      })}

      <EnquiryBand title="Not sure where you fit?" body="Tell us what you need to store, cool or control." ctx={{ service: "unsure" }} />
    </SiteLayout>
  );
}
