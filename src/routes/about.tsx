import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { Container, EnquiryBand, PageIntro, SectionHead } from "@/components/site/blocks";
import { GROUP_COMPANY, HISTORY, IMG, RANKING_CLAIM } from "@/components/site/content";
import { ADDRESS, BRAND, COMPANY, DIRECTIONS_HREF, HOURS, REGISTRATION } from "@/components/home/site";
import { pageHead } from "@/components/site/seo";
import { Disclosure } from "@/components/site/Disclosure";
import { SECTION_PHOTOS } from "@/components/site/wb-media";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "About Wong Brothers Refrigeration | Cold Room Contractor since 1964, Kuala Lumpur",
      description: "Wong Brothers Refrigeration started in 1964 and is based on Jalan Ipoh, Kuala Lumpur. We design, manufacture, install, test, commission and maintain commercial and industrial refrigeration across Malaysia.",
      path: "/about",
      image: IMG.agilitic.src,
    }),
  component: About,
});

const TEAM = [
  { t: "One team from design to handover", d: "Design, panel manufacture, installation, testing and commissioning, from one contractor, quickly and cost-effectively to each customer's specification." },
  { t: "Trained people", d: "Our designers, supervisors and technicians receive regular training, including exposure to refrigeration practice in Britain, Germany and the USA." },
  { t: "Supervised and tested", d: "Every project is supervised by our project team to meet the specification and the programme, and systems are tested to ASHRAE and industry standards at commissioning." },
];

const TURNING_POINTS = [
  { y: "1964", t: "Starts in refrigeration in Kuala Lumpur" },
  { y: "1998", t: "KLIA flight kitchen and cargo complex; Nestlé Chembong" },
  { y: "Today", t: `${RANKING_CLAIM}` },
];

function About() {
  return (
    <SiteLayout>
      <PageIntro
        eyebrow="About Wong Brothers"
        title="Meet the team behind your cold room"
        intro={<><p>You can work with one team to plan the room, fit the refrigeration and test the system. That team can also maintain it after handover.</p><p className="mt-3 text-base">Wong Brothers began refrigeration work in Kuala Lumpur in 1964 and was incorporated in 1973. From our base on Jalan Ipoh we work across Malaysia, for customers from quick-service restaurants to large warehouses.</p></>}
        image={IMG.agilitic}
      />

      <section className="py-14">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHead title="Our history" />
            <ol className="mt-8 grid gap-4 sm:grid-cols-3">
              {TURNING_POINTS.map((t) => (
                <li key={t.y} className="border-t-2 border-primary pt-3">
                  <p className="text-2xl font-bold tracking-tight text-navy">{t.y}</p>
                  <p className="mt-1 text-sm">{t.t}</p>
                </li>
              ))}
            </ol>
            <figure className="mt-6">
              <img src={SECTION_PHOTOS.chembong1998.src} alt={SECTION_PHOTOS.chembong1998.alt} loading="lazy" decoding="async" className="aspect-[16/9] w-full rounded-lg object-cover" />
              <figcaption className="mt-1 text-xs text-muted-foreground">Factory enclosure for Nestlé at Chembong, 1998.</figcaption>
            </figure>
            <Disclosure id="history" summary="See the years in between" className="mt-6">
              <ol className="mt-2 border-l-2 border-ice pl-6">
                {HISTORY.filter(([y]) => !TURNING_POINTS.some((p) => p.y === y)).map(([y, t]) => (
                  <li key={y} className="relative pb-6 last:pb-0">
                    <span className="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-primary" aria-hidden />
                    <p className="text-sm font-bold text-primary">{y}</p>
                    <p className="mt-1">{t}</p>
                  </li>
                ))}
              </ol>
            </Disclosure>
          </div>
          <div id="team" className="scroll-mt-24">
            <SectionHead title="How we work" />
            <ul className="mt-8 grid gap-5">
              {TEAM.map((m) => (
                <li key={m.t} className="rounded-lg border border-border p-5">
                  <p className="font-bold">{m.t}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{m.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-surface py-14">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Where we work" title="Across Malaysia, and beyond" intro={<p>From Kuala Lumpur we cover projects throughout Malaysia: the KLIA flight kitchen in Sepang, cold stores across Shah Alam, snow centres from Butterworth to Genting Highlands. Overseas, we built the sorting, blast-freezing and frozen-storage facilities for a tuna processor in the Maldives.</p>} />
            <Link to="/projects" className="mt-5 inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline">See our projects <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <div id="group" className="scroll-mt-24 rounded-lg border border-border bg-background p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Our group</p>
            <h2 className="mt-2 text-2xl font-bold">Refrigerated truck bodies</h2>
            <p className="mt-2 text-muted-foreground">{GROUP_COMPANY.d} For a truck body, contact them directly.</p>
            <a href={GROUP_COMPANY.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline">{GROUP_COMPANY.name} <ArrowRight className="h-4 w-4" aria-hidden /></a>
          </div>
        </Container>
      </section>

      <section id="visit" className="scroll-mt-24 py-14">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="text-2xl font-bold">Visit us</h2>
            <p className="mt-3 flex gap-2"><MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />{ADDRESS}</p>
            <p className="mt-2 flex gap-2"><Clock className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />{HOURS}</p>
            <a href={DIRECTIONS_HREF} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline">Get directions <ArrowRight className="h-4 w-4" aria-hidden /></a>
          </div>
          <div className="text-sm text-muted-foreground">
            <h2 className="text-base font-bold text-foreground">Company details</h2>
            <p className="mt-2">{BRAND} is {COMPANY}, company no. {REGISTRATION}.</p>
          </div>
        </Container>
      </section>

      <EnquiryBand />
    </SiteLayout>
  );
}
