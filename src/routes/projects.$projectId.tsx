import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { Container, EnquireLink, PhotoStrip } from "@/components/site/blocks";
import { CASE_PHOTOS } from "@/components/site/wb-media";
import { ScaleGraphic } from "@/components/site/ScaleGraphic";
import { APPLICATIONS, PROJECTS, projectById } from "@/components/site/content";
import { SOLUTIONS } from "@/components/home/site";
import { pageHead } from "@/components/site/seo";

export const Route = createFileRoute("/projects/$projectId")({
  loader: ({ params }) => {
    const p = projectById(params.projectId);
    if (!p) throw notFound();
    return { id: p.id };
  },
  head: ({ params }) => {
    const p = projectById(params.projectId);
    return p
      ? pageHead({ title: `${p.title}, ${p.client} | Wong Brothers Refrigeration`, description: p.description, path: `/projects/${p.id}` })
      : { meta: [{ title: "Project not found | Wong Brothers Refrigeration" }] };
  },
  component: Case,
});

const SERVICE_PAGE: Record<string, string> = { warehouse: "/warehouses", system: "/refrigeration-systems", "cold-room": "/cold-rooms" };

function Case() {
  const { id } = Route.useLoaderData();
  const p = projectById(id)!;
  const i = PROJECTS.findIndex((x) => x.id === p.id);
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length]!;
  const next = PROJECTS[(i + 1) % PROJECTS.length]!;
  const app = APPLICATIONS.find((a) => a.key === p.application);
  const servicePage = SOLUTIONS.find((s) => s.to === SERVICE_PAGE[p.type]);
  const ctx = { service: p.type, application: p.application, project: p.id };
  return (
    <SiteLayout>
      <section className="relative isolate bg-navy text-navy-foreground">
        <div className="panel-ribs-dark" aria-hidden="true" />
        <Container className="py-10 lg:py-14">
          <nav aria-label="Breadcrumb" className="text-sm text-navy-muted">
            <Link to="/projects" className="inline-flex min-h-11 items-center gap-1 hover:text-navy-foreground"><ArrowLeft className="h-4 w-4" aria-hidden />All projects</Link>
          </nav>
          <div className="mt-2 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ice">{app?.label} · {p.place}{p.when ? ` · ${p.when}` : ""}</p>
              <h1 className="mt-3 text-[32px] font-bold leading-tight tracking-tight text-balance sm:text-5xl">{p.title}</h1>
              <p className="mt-2 text-lg text-navy-muted">{p.client}</p>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed">{p.summary}</p>
            </div>
            <div className="border-l-2 border-ice pl-5">
              <p className="whitespace-nowrap text-5xl font-bold tracking-tight tabular-nums sm:text-6xl">{p.figure[0]}</p>
              <p className="mt-1 text-navy-muted">{p.figure[1]}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 lg:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="grid gap-8">
            <div className={CASE_PHOTOS[p.id] || p.id === "davids-distribution-warehouse" ? "grid gap-5 sm:grid-cols-[auto_1fr] sm:items-start" : ""}>
              {CASE_PHOTOS[p.id] && <PhotoStrip photos={CASE_PHOTOS[p.id]!} />}
              {!CASE_PHOTOS[p.id] && p.id === "davids-distribution-warehouse" && (
                <figure className="sm:w-72">
                  <div className="aspect-[4/3] overflow-hidden rounded-md"><ScaleGraphic /></div>
                  <figcaption className="mt-1 text-xs text-muted-foreground">Floor plan drawn to scale: 135 m × 36 m, 9.5 m high.</figcaption>
                </figure>
              )}
              <div><h2 className="text-xl font-bold">The result</h2><p className="mt-2 leading-relaxed text-muted-foreground">{p.result}</p></div>
            </div>
            <div><h2 className="text-xl font-bold">The challenge</h2><p className="mt-2 leading-relaxed text-muted-foreground">{p.challenge}</p></div>
            <div><h2 className="text-xl font-bold">What we did</h2><p className="mt-2 leading-relaxed text-muted-foreground">{p.role}</p></div>
            {p.context?.map((c) => <p key={c} className="border-l-2 border-border pl-4 text-sm text-muted-foreground">{c}</p>)}
            <details className="group rounded-md border border-border">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 font-semibold">
                Technical schedule
                <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <dl className="divide-y divide-border border-t border-border text-sm">
                {p.schedule.map(([k, v]) => (
                  <div key={k} className="grid gap-1 px-4 py-3 sm:grid-cols-[12rem_1fr]">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </div>
          <aside className="grid content-start gap-5">
            <div className="rounded-lg bg-surface p-6">
              <h2 className="font-bold">Planning something similar?</h2>
              <EnquireLink ctx={ctx} className="mt-3">{{ warehouse: "Plan a similar cold store", system: "Plan a similar refrigeration system", "cold-room": "Plan a similar cold room" }[p.type as string] ?? "Plan a similar project"}</EnquireLink>
            </div>
            <nav aria-label="Related" className="rounded-lg border border-border p-6 text-sm">
              <h2 className="font-bold">Related</h2>
              <ul className="mt-2">
                {servicePage && <li><Link to={servicePage.to} className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline">{servicePage.label} <ArrowRight className="h-4 w-4" aria-hidden /></Link></li>}
                {app && <li><Link to="/applications" hash={app.key} className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline">{app.label} <ArrowRight className="h-4 w-4" aria-hidden /></Link></li>}
              </ul>
            </nav>
          </aside>
        </Container>
      </section>

      <nav aria-label="More case studies" className="border-t border-border bg-surface">
        <Container className="grid gap-2 py-6 sm:grid-cols-2">
          <Link to="/projects/$projectId" params={{ projectId: prev.id }} className="group flex min-h-14 items-center gap-3 rounded-md p-2 hover:bg-background">
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden /><span><span className="block text-xs text-muted-foreground">Previous case</span><span className="font-semibold group-hover:text-primary">{prev.title}</span></span>
          </Link>
          <Link to="/projects/$projectId" params={{ projectId: next.id }} className="group flex min-h-14 items-center justify-end gap-3 rounded-md p-2 text-right hover:bg-background">
            <span><span className="block text-xs text-muted-foreground">Next case</span><span className="font-semibold group-hover:text-primary">{next.title}</span></span><ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
        </Container>
      </nav>
    </SiteLayout>
  );
}
