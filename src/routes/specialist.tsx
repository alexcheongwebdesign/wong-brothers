import { asset } from "@/lib/base";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { Container, EnquireLink, PhotoStrip, EnquiryBand, SectionHead } from "@/components/site/blocks";
import { PANEL_USES, SNOW_CENTRES, SNOW_FACILITIES, TELECOM_CABIN } from "@/components/site/content";
import { pageHead } from "@/components/site/seo";
import { Disclosure } from "@/components/site/Disclosure";
import { SECTION_PHOTOS } from "@/components/site/wb-media";

export const Route = createFileRoute("/specialist")({
  head: () =>
    pageHead({
      title: "Clean Rooms, Environmental Chambers & Indoor Snow | Wong Brothers Refrigeration",
      description: "Clean-room enclosures, environment-controlled chambers, indoor snow centres and telecom cabins built with Wong Brothers Refrigeration's polyurethane panels and refrigeration.",
      path: "/specialist",
    }),
  component: Specialist,
});

const CHOICES = [
  { id: "clean-rooms", label: "Clean rooms", line: "Keep production separate" },
  { id: "environmental-chambers", label: "Environmental chambers", line: "Control climate for trials" },
  { id: "indoor-snow", label: "Indoor snow", line: "Four projects in Malaysia" },
  { id: "telecom-cabins", label: "Telecom cabins", line: "Shelter outdoor equipment" },
];

const CLEAN_ROOM_BENEFITS = ["Short construction period", "Clean environment", "Energy saving", "Easy to reconfigure later", "Cost-effective"];

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2">
      {items.map((t) => <li key={t} className="flex gap-3 text-sm"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />{t}</li>)}
    </ul>
  );
}

function Specialist() {
  return (
    <SiteLayout>
      <section className="border-b border-border">
        <Container className="py-10 lg:py-14">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <SectionHead as="h1" eyebrow="Specialist work" title="What conditions does your space need?" intro={<p>Tell us what happens inside, from clean production and plant trials to indoor snow.</p>} />
              <ul className="mt-6 grid grid-cols-2 gap-2" aria-label="Choose a specialist space">
                {CHOICES.map((c) => (
                  <li key={c.id}>
                    <a href={`#${c.id}`} className="flex h-full min-h-16 flex-col justify-center rounded-md border border-border bg-background px-3 py-2 hover:border-primary">
                      <span className="font-bold leading-snug">{c.label}</span>
                      <span className="text-xs text-muted-foreground">{c.line}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">Also: <a href="#chembong-1998" className="font-semibold text-primary hover:underline">a 1998 factory enclosure</a> · <a href="#other-uses" className="font-semibold text-primary hover:underline">other panel uses</a></p>
            </div>
            <figure>
              <img src={asset("/images/choose-specialist-nestle.jpg")} alt="Long clean production hall lined with white insulated panels" decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover" />
              <figcaption className="mt-1 text-xs text-muted-foreground">Clean-room hall, Nestlé Chembong, 2013</figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section id="clean-rooms" data-enquiry-service="specialist" data-enquiry-application="specialist" data-enquiry-item="clean-rooms" className="scroll-mt-20 py-14">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHead title="Clean rooms" intro={<p>What needs to stay separate from the rest of your production area? Start with the work inside and how people and materials enter.</p>} />
            <p className="mt-4 text-muted-foreground">In 2013 we built a clean-room hall for Nestlé at Chembong. <Link to="/projects" hash="nestle-chembong-2013" className="font-semibold text-primary hover:underline">See the photos</Link></p>
            <Disclosure id="clean-room-panels-why" summary={<span className="font-semibold">Why panels suit clean rooms</span>} className="mt-5" triggerClassName="min-h-12 rounded-md border border-border px-4 hover:border-primary" panelClassName="pt-3">
              <p className="mb-3 text-sm text-muted-foreground">Our prefabricated polyurethane panels are used for clean rooms in the electronics, semiconductor, food and telecommunications industries, with a large range of accessories for different designs.</p>
              <Bullets items={CLEAN_ROOM_BENEFITS} />
            </Disclosure>
            <EnquireLink ctx={{ service: "specialist", application: "specialist", item: "clean-rooms" }} className="mt-5">Ask about a clean room</EnquireLink>
          </div>
          <div>
            <h3 className="text-lg font-bold">Panels for clean rooms</h3>
            <p className="mt-2 text-sm text-muted-foreground">Clean-room panels come up to 12 m long, with a choice of finishes, locking and ceiling-suspension systems, coved corners and windows. The full options are on the technical page.</p>
            <Link to="/technical" hash="clean-room-panels" className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary hover:underline">Full panel specifications <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
        </Container>
      </section>

      <section id="chembong-1998" data-enquiry-service="specialist" data-enquiry-application="manufacturing" className="scroll-mt-20 bg-navy py-14 text-navy-foreground">
        <Container className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ice">Factory enclosure · Completed May 1998</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">Nestlé Sugar Factory, Chembong</h2>
            <p className="mt-4 leading-relaxed text-navy-foreground/90">To meet stringent hygiene requirements, the whole factory was enveloped in our prefabricated polyurethane panels.</p>
            <figure className="mt-6">
              <img src={SECTION_PHOTOS.chembong1998.src} alt={SECTION_PHOTOS.chembong1998.alt} loading="lazy" width={788} height={300} className="h-auto w-full max-w-md rounded-md" />
              <figcaption className="mt-2 text-xs text-navy-muted">{SECTION_PHOTOS.chembong1998.caption}</figcaption>
            </figure>
            <p className="mt-4 text-sm text-navy-muted">Our project galleries also hold a separate clean-room job at Nestlé Chembong in 2013. <Link to="/projects" hash="nestle-chembong-2013" className="font-semibold text-navy-foreground underline decoration-ice underline-offset-4">See the 2013 record</Link></p>
          </div>
          <dl className="grid grid-cols-2 gap-6 border-l-2 border-ice pl-6">
            <div><dt className="text-sm text-navy-muted">Floor area enclosed</dt><dd className="text-4xl font-bold tracking-tight">7,000 m²</dd></div>
            <div><dt className="text-sm text-navy-muted">Height</dt><dd className="text-4xl font-bold tracking-tight">Up to 11.5 m</dd></div>
          </dl>
        </Container>
      </section>

      <section id="environmental-chambers" data-enquiry-service="specialist" data-enquiry-application="specialist" data-enquiry-item="environmental-chambers" className="scroll-mt-20 py-14">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <SectionHead title="Environmental chambers" intro={<p>For growing trials, you can control temperature, light and carbon dioxide together.</p>} />
            <EnquireLink ctx={{ service: "specialist", application: "specialist", item: "environmental-chambers" }} className="mt-4">Ask about a controlled-environment room</EnquireLink>
          </div>
          <article className="rounded-lg border border-border p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Example · Shah Alam · 1990</p>
            <h3 className="mt-2 text-lg font-bold">Four Season Environment Controlled Chamber</h3>
            <p className="mt-2 text-sm text-muted-foreground">A 1,300 m² research facility that simulates a temperate climate so temperate plants can grow in Malaysia, with artificial snow in its winter season. It was also the first of our four indoor snow projects.</p>
          </article>
        </Container>
      </section>

      <section id="indoor-snow" data-enquiry-service="specialist" data-enquiry-application="specialist" data-enquiry-item="indoor-snow" className="scroll-mt-20 border-y border-border bg-surface py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-start">
            <div className="order-2">
              <figure className="max-w-lg">
                <img src={SECTION_PHOTOS.snow[1]!.src} alt={SECTION_PHOTOS.snow[1]!.alt} decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover" />
                <figcaption className="mt-1 text-xs text-muted-foreground">{SECTION_PHOTOS.snow[1]!.caption}</figcaption>
              </figure>
              <ul className="mt-3 grid max-w-lg grid-cols-3 gap-2">
                {[0, 2, 3].map((i) => SECTION_PHOTOS.snow[i]!).map((x) => (
                  <li key={x.src}><figure><img src={x.src} alt={x.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-md object-cover" /><figcaption className="mt-1 text-xs text-muted-foreground">{x.caption}</figcaption></figure></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Indoor snow in Malaysia</h2>
              <p className="mt-3 flex items-baseline gap-3"><span className="text-5xl font-bold tracking-tight text-navy">4</span><span className="text-muted-foreground">indoor snow projects: a research chamber in Shah Alam and three leisure attractions</span></p>
              <p className="mt-3 text-muted-foreground">We can act as turnkey contractor, design consultant or joint-venture partner. A snow centre can sit in a shopping mall, an amusement park or a building of its own.</p>
              <Disclosure id="snow-projects" summary={<span className="font-semibold">Explore the four projects</span>} className="mt-5" triggerClassName="min-h-12 rounded-md border border-border bg-background px-4 hover:border-primary" panelClassName="pt-3">
                <ol className="grid gap-4 pt-2">
                  {SNOW_CENTRES.map((c) => (
                    <li key={c.name} className="border-l-2 border-primary pl-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{c.place} · {c.year ?? "year not listed"}</p>
                      <p className="mt-1 font-bold">{c.name}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
                    </li>
                  ))}
                </ol>
              </Disclosure>
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <h3 className="font-bold">What a snow attraction can include</h3>
              <div className="mt-3"><Bullets items={SNOW_FACILITIES} /></div>
            </div>
            <EnquireLink ctx={{ service: "specialist", application: "specialist", item: "indoor-snow" }}>Discuss a snow or leisure project</EnquireLink>
          </div>
        </Container>
      </section>

      <section id="telecom-cabins" data-enquiry-service="specialist" data-enquiry-application="specialist" data-enquiry-item="telecom-cabins" className="scroll-mt-20 py-14">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHead title="Telecom cabins" intro={<p>Where will the equipment sit? Our polyurethane cabins go directly outdoors, by roads, at remote sites and on construction sites. We have supplied them to Malaysia's leading operators, including {TELECOM_CABIN.clients.join(", ").replace(/, ([^,]*)$/, " and $1")}.</p>} />
            <PhotoStrip photos={[SECTION_PHOTOS.cabin]} className="mt-6" />
            <EnquireLink ctx={{ service: "specialist", application: "specialist", item: "telecom-cabins" }} className="mt-4">Ask about telecom cabins</EnquireLink>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div><h3 className="font-bold">Features</h3><div className="mt-3"><Bullets items={TELECOM_CABIN.features} /></div></div>
            <div><h3 className="font-bold">Where they're used</h3><div className="mt-3"><Bullets items={TELECOM_CABIN.uses} /></div></div>
          </div>
        </Container>
      </section>

      <section id="other-uses" className="scroll-mt-20 border-t border-border bg-surface py-14">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <SectionHead title="Other panel uses" intro="Our polyurethane panels are designed for:" />
          <Bullets items={PANEL_USES} />
        </Container>
      </section>

      <EnquiryBand ctx={{ service: "specialist" }} title="Planning a specialist space?" body="Tell us what the space is for and roughly how large it is." cta="Discuss a specialist project" />
    </SiteLayout>
  );
}
