import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PREVIEW } from "../home/site";
import { Reveal } from "../home/Reveal";
import { SAMPLE_BRANDS, SERVICES, type Project, type SiteImage } from "./content";
import { contactSearch, type EnquiryContext } from "./enquiry-context";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1200px] px-5 ${className}`}>{children}</div>;
}

export function SectionHead({ eyebrow, title, intro, dark = false, as: H = "h2" }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; dark?: boolean; as?: "h1" | "h2" }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${dark ? "text-ice" : "text-primary"}`}>{eyebrow}</p>}
      <H className={`mt-3 font-bold tracking-tight text-balance ${H === "h1" ? "text-[34px] leading-[1.1] sm:text-5xl" : "text-3xl sm:text-4xl"}`}>{title}</H>
      {intro && <div className={`mt-4 text-lg leading-relaxed ${dark ? "text-navy-muted" : "text-muted-foreground"}`}>{intro}</div>}
    </div>
  );
}

export function PageIntro({ eyebrow, title, intro, image, children }: { eyebrow: string; title: string; intro: ReactNode; image?: SiteImage; children?: ReactNode }) {
  return (
    <section className="border-b border-border">
      <Container className={`grid gap-8 py-10 lg:py-14 ${image ? "lg:grid-cols-[1fr_1fr] lg:items-center" : ""}`}>
        <div>
          <SectionHead as="h1" eyebrow={eyebrow} title={title} intro={intro} />
          {children}
        </div>
        {image && <CaptionedPhoto image={image} priority className="aspect-[16/10]" />}
      </Container>
    </section>
  );
}

/** Photo with a visible caption saying where it comes from. Illustrations are labelled as such. */
export function CaptionedPhoto({ image, className = "", priority = false, dark = false }: { image: SiteImage; className?: string; priority?: boolean; dark?: boolean }) {
  return (
    <div>
      <Photo src={image.src} alt={image.alt} priority={priority} className={className} />
      <p className={`mt-2 flex items-start gap-1.5 text-xs ${dark ? "text-navy-muted" : "text-muted-foreground"}`}>
        {image.source === "illustration" && <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${dark ? "bg-white/15 text-navy-foreground" : "bg-ice-soft text-navy"}`}>Illustration</span>}
        <span>{image.caption}</span>
      </p>
    </div>
  );
}

/** WB's own small photos, shown near their published size so they stay sharp. */
export function PhotoStrip({ photos, className = "" }: { photos: SiteImage[]; className?: string }) {
  return (
    <figure className={className}>
      <div className="flex flex-wrap gap-3">
        {photos.map((p) => <img key={p.src} src={p.src} alt={p.alt} loading="lazy" decoding="async" className="h-48 w-auto max-w-full rounded-md border border-border object-cover sm:h-56" />)}
      </div>
      <figcaption className="mt-2 text-xs text-muted-foreground">{photos[0]?.caption}</figcaption>
    </figure>
  );
}

/** Jump links for the sections of a long page. */
export function OnThisPage({ links, label = "On this page" }: { links: { id: string; label: string }[]; label?: string }) {
  return (
    <nav aria-label={label} className="mt-6 flex flex-wrap gap-2">
      {links.map((l) => (
        <a key={l.id} href={`#${l.id}`} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-sm font-semibold hover:border-primary hover:text-primary">{l.label}</a>
      ))}
    </nav>
  );
}

/** A text link into the enquiry form carrying the visitor's explicit choice. */
export function EnquireLink({ ctx, children, dark = false, className = "" }: { ctx: EnquiryContext; children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <Link to="/contact" search={contactSearch(ctx)} className={`inline-flex min-h-11 items-center gap-1 font-semibold ${dark ? "text-navy-foreground underline decoration-ice decoration-2 underline-offset-4" : "text-primary hover:underline"} ${className}`}>
      {children} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
    </Link>
  );
}

export function PrimaryLink({ to, hash, search, children, light = false, className = "" }: { to: string; hash?: string | undefined; search?: Record<string, string> | undefined; children: ReactNode; light?: boolean; className?: string }) {
  return (
    <Link
      to={to}
      {...(hash ? { hash } : {})}
      {...(search ? { search } : {})}
      className={`motion-button inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-6 py-3 font-semibold ${className} ${light ? "bg-background text-navy hover:bg-ice-soft" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}
    >
      {children}
      <ArrowRight className="motion-arrow h-4 w-4" aria-hidden />
    </Link>
  );
}

export function SecondaryLink({ to, hash, search, children, className = "" }: { to: string; hash?: string | undefined; search?: Record<string, string> | undefined; children: ReactNode; className?: string }) {
  return (
    <Link to={to} {...(hash ? { hash } : {})} {...(search ? { search } : {})} className={`motion-button inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-background px-6 py-3 font-semibold hover:bg-surface ${className}`}>
      {children}
    </Link>
  );
}

/** Sample equipment brands for the private preview only. Renders nothing once PREVIEW is off. */
export function BrandRow({ heading = "Sample equipment brands" }: { heading?: string }) {
  if (!PREVIEW) return null;
  return (
    <div className="grid gap-3 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-10">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {heading} <span className="block font-medium normal-case tracking-normal sm:inline"><span className="hidden sm:inline">· </span>Examples for this preview while we wait for Wong Brothers’ brochures</span>
      </p>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-4" aria-label={`${heading}, preview examples only`}>
        {SAMPLE_BRANDS.map((b) => (
          <li key={b} className="text-lg font-bold tracking-tight text-navy sm:text-center md:text-xl">{b}</li>
        ))}
      </ul>
    </div>
  );
}

/** Photo with the signature asymmetric corner and a one-time reveal (skipped with reduced motion). */
/** A photo in a plain frame with even, modest corners, shown at once. Only the home hero passes
 *  `signature` for the one distinctive lower-left curve. */
export function Photo({ src, alt, className = "", priority = false, signature = false }: { src: string; alt: string; className?: string; priority?: boolean; signature?: boolean }) {
  return (
    <figure className={`${signature ? "signature-shape" : "rounded-lg"} relative overflow-hidden bg-muted ${className}`}>
      <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" className="h-full w-full object-cover" />
    </figure>
  );
}

const serviceLabel = (p: Project) => SERVICES.find((s) => s.key === p.type)?.label;

/** The one large project on navy: short account, one figure, a case link. */
export function FeaturedProject({ p }: { p: Project }) {
  return (
    <Reveal className="flex h-full flex-col">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ice">Featured project · {serviceLabel(p)}</p>
      <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{p.title}</h3>
      <p className="mt-1 text-sm text-navy-muted">{p.client} · {p.place}{p.when ? ` · ${p.when}` : ""}</p>
      <div className="mt-6 border-l-2 border-ice pl-5">
        <p className="whitespace-nowrap text-5xl font-bold tracking-tight tabular-nums sm:text-6xl">{p.figure[0]}</p>
        <p className="mt-1 text-navy-muted">{p.figure[1]}</p>
      </div>
      <p className="mt-6 leading-relaxed text-navy-foreground/90">{p.summary}</p>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
        <Link to="/projects/$projectId" params={{ projectId: p.id }} className="inline-flex min-h-11 items-center gap-1 font-semibold text-navy-foreground underline decoration-ice decoration-2 underline-offset-4 hover:decoration-navy-foreground">
          Read the case<span className="sr-only">: {p.title}</span> <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </Reveal>
  );
}

/** Compact link to a project: title, figure, where and when. */
export function ProjectLink({ p, dark = false }: { p: Project; dark?: boolean }) {
  return (
    <Link
      to="/projects/$projectId"
      params={{ projectId: p.id }}
      className={`group flex items-center justify-between gap-4 border-t py-4 ${dark ? "border-white/15 hover:text-ice" : "border-border hover:text-primary"}`}
    >
      <span className="min-w-0">
        <span className="block font-semibold">{p.title}</span>
        <span className={`block text-sm ${dark ? "text-navy-muted" : "text-muted-foreground"}`}>{p.figure[0]} {p.figure[1]} · {p.client}, {p.when?.replace(/^(Completed|Operational) /, "") ?? p.place}</span>
      </span>
      <ArrowRight className="motion-arrow h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
    </Link>
  );
}

export function EnquiryBand({ title = "Tell us what you need to keep cold.", body = "A rough size and the site location are enough to start.", ctx = {}, cta = "Request a quote" }: { title?: string; body?: string; ctx?: EnquiryContext; cta?: string }) {
  return (
    <section className="bg-navy text-navy-foreground">
      <Container className="flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance">{title}</h2>
          <p className="mt-3 text-navy-muted">{body}</p>
        </div>
        <PrimaryLink to="/contact" search={contactSearch(ctx)} light>{cta}</PrimaryLink>
      </Container>
    </section>
  );
}
