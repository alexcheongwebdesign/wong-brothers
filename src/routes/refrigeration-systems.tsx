import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { BrandRow, Container, EnquireLink, EnquiryBand, OnThisPage, PageIntro, SectionHead } from "@/components/site/blocks";
import { CycleExplorer } from "@/components/site/CycleExplorer";
import { Reveal } from "@/components/home/Reveal";
import { EQUIPMENT, IMG, projectById, SYSTEM_TYPES } from "@/components/site/content";
import { pageHead } from "@/components/site/seo";
import { CoolingNeeds } from "@/components/site/CoolingNeeds";
import { Disclosure } from "@/components/site/Disclosure";

export const Route = createFileRoute("/refrigeration-systems")({
  head: () =>
    pageHead({
      title: "Refrigeration Systems, Water Chillers & Process Cooling | Wong Brothers Refrigeration",
      description: "Wong Brothers Refrigeration supplies, installs and maintains refrigeration systems in Malaysia: single-room units, centralised and parallel plant, ammonia systems, water chillers, process cooling and blast freezing.",
      path: "/refrigeration-systems",
      image: IMG.corridor.src,
    }),
  component: Systems,
});

const SECTIONS = [
  { id: "cooling", label: "What needs cooling?" },
  { id: "how-it-works", label: "How it works" },
  { id: "system-types", label: "System types" },
  { id: "equipment", label: "Equipment" },
  { id: "support", label: "Maintenance" },
];

const PARTS = [
  { t: "Evaporator", d: "Inside the room. It absorbs heat from the air and the stored product." },
  { t: "Compressor", d: "Raises the refrigerant's pressure and keeps it moving. Large stores run several in parallel." },
  { t: "Condenser", d: "Releases the heat outside, air-cooled, water-cooled or evaporative." },
  { t: "Expansion valve", d: "Drops the pressure so the refrigerant is cold again when it reaches the evaporator." },
];

function Systems() {
  return (
    <SiteLayout>
      <PageIntro
        eyebrow="Refrigeration systems"
        title="Keep your rooms cold and your production line running."
        intro={<p>Whether you’re adding a room, cooling a machine or replacing an ageing system, start with what needs cooling and when you need it.</p>}
        image={IMG.plantIllustration}
      >
        <OnThisPage links={SECTIONS} />
      </PageIntro>

      <section id="cooling" className="scroll-mt-24 py-14">
        <Container>
          <CoolingNeeds />
        </Container>
      </section>

      <section id="how-it-works" className="scroll-mt-24 py-14">
        <Container>
          <SectionHead title="How does the cooling work?" intro="The room keeps heat out. The system carries heat from inside to outside, in a continuous loop. Choose a stage to follow it." />
          <div className="mt-8"><CycleExplorer parts={PARTS} /></div>
          <div id="brands" className="mt-10 scroll-mt-24 border-y border-border py-5"><BrandRow /></div>
        </Container>
      </section>

      <section id="system-types" className="scroll-mt-24 border-y border-border bg-surface py-14">
        <Container>
          <SectionHead title="From a single room to a whole facility" intro="The right system depends on how many rooms you have, their temperatures and how long you can afford to stop." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {SYSTEM_TYPES.map((s, i) => {
              const ex = projectById(s.example);
              return (
                <Reveal key={s.t} delay={i * 60} className="flex flex-col rounded-lg border border-border bg-background p-6">
                  <h3 id={s.id} className="scroll-mt-24 text-lg font-bold">{s.t}</h3>
                  <p className="mt-1 flex-1 text-sm text-muted-foreground">{s.d}</p>
                  {ex && (
                    <Link to="/projects/$projectId" params={{ projectId: ex.id }} className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4 hover:text-primary">
                      <span>
                        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-primary">Example</span>
                        <span className="block text-sm font-semibold">{ex.title.includes(ex.client.split(" ")[0]!) ? ex.title : `${ex.title}, ${ex.client}`}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                    </Link>
                  )}
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-surface py-12">
        <Container>
          <Disclosure
            id="equipment"
            ids={["monitoring"]}
            summary={<span><span className="block text-2xl font-bold tracking-tight">View equipment and specifications</span><span className="mt-1 block text-sm font-normal text-muted-foreground">Eight kinds of equipment from the schedules of our projects</span></span>}
            triggerClassName="min-h-16 py-2 hover:text-primary"
            panelClassName="pt-6"
          >
            <dl className="divide-y divide-border border-y border-border bg-background text-sm">
              {EQUIPMENT.map(([k, v]) => (
                <div key={k} id={k.startsWith("Controls") ? "monitoring" : undefined} className="grid scroll-mt-24 gap-1 px-4 py-3 sm:grid-cols-[14rem_1fr]">
                  <dt className="font-semibold">{k}</dt>
                  <dd className="text-muted-foreground">
                    {v.replace(/\.?$/, ".")}
                    {k.startsWith("Controls") && <> At the KLIA flight kitchen, temperatures are recorded automatically for airline hygiene audits. <Link to="/projects/$projectId" params={{ projectId: "klia-flight-kitchen" }} className="font-semibold text-primary hover:underline">KLIA flight kitchen</Link></>}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 max-w-3xl text-sm text-muted-foreground">Industrial refrigeration removes heat from products and processes at a larger scale and lower temperatures than air conditioning. We design to ASHRAE standards and manufacturers' guidelines, with generously sized condensers and approved components, to keep running and maintenance costs down.</p>
          </Disclosure>
        </Container>
      </section>

      <section id="support" data-enquiry-service="support" className="scroll-mt-24 py-14">
        <Container className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <SectionHead title="Commissioning and maintenance" intro={<p>Every installation is supervised by our project team and tested to ASHRAE and industry standards before handover. We design, build, commission and maintain refrigeration, so the people who built your system can look after it.</p>} />
          <div className="rounded-lg bg-surface p-6">
            <h3 className="font-bold">Need an existing system looked at?</h3>
            <p className="mt-2 text-sm text-muted-foreground">Tell us what equipment you have and what it's doing.</p>
            <EnquireLink ctx={{ service: "support" }} className="mt-2">Ask about maintenance</EnquireLink>
          </div>
        </Container>
      </section>

      <EnquiryBand ctx={{ service: "system" }} title="Planning a refrigeration system?" body="Tell us how many rooms, the temperatures you need and where the site is." cta="Discuss a system installation" />
    </SiteLayout>
  );
}
