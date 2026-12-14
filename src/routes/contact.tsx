import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone, Printer, type LucideIcon } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { Container, SectionHead } from "@/components/site/blocks";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { isAppKey, isServiceKey, projectById, techItem, type AppKey, type ServiceKey } from "@/components/site/content";
import { ADDRESS, COMPANY, DIRECTIONS_HREF, EMAIL, FAX_LABEL, HOURS, PHONE_HREF, PHONE_LABEL, REGISTRATION, WHATSAPP_LABEL } from "@/components/home/site";
import { pageHead } from "@/components/site/seo";
import { headingFor, whatsappHref } from "@/components/site/enquiry-context";

type Search = { service?: ServiceKey | undefined; project?: string | undefined; application?: AppKey | undefined; item?: string | undefined; ref?: "kept" | undefined };

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    service: isServiceKey(s["service"]) ? s["service"] : undefined,
    project: typeof s["project"] === "string" ? projectById(s["project"])?.id : undefined,
    application: isAppKey(s["application"]) ? s["application"] : undefined,
    item: typeof s["item"] === "string" ? techItem(s["item"])?.id : undefined,
    ref: s["ref"] === "kept" ? "kept" : undefined,
  }),
  head: () =>
    pageHead({
      title: "Request a Quote | Wong Brothers Refrigeration",
      description: "Tell Wong Brothers Refrigeration about your cold room, warehouse, refrigeration, process cooling, specialist or technical enquiry. Call, WhatsApp, email or visit us on Jalan Ipoh, Kuala Lumpur.",
      path: "/contact",
    }),
  component: Contact,
});

function Item({ icon: Icon, label, href, text, external = false, desktopOnly = false }: { icon: LucideIcon; label: string; href?: string; text: string; external?: boolean; desktopOnly?: boolean }) {
  return (
    <li className={`gap-4 ${desktopOnly ? "hidden lg:flex" : "flex"}`}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-ice-soft text-primary"><Icon className="h-5 w-5" aria-hidden /></span>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{label}</p>
        {href ? (
          <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex min-h-11 items-center break-words font-semibold hover:text-primary">{text}</a>
        ) : (
          <p className="mt-1 font-semibold">{text}</p>
        )}
      </div>
    </li>
  );
}

function Contact() {
  const { service, project, application, item, ref } = Route.useSearch();
  const navigate = useNavigate({ from: "/contact" });
  const wa = whatsappHref({ service, project, application, item, ref });
  const heading = headingFor({ service, item });
  // Keep the query in step with the form without remounting it, so typed details survive.
  const onSelection = (next: Search) => {
    void navigate({ search: { service: next.service, project: next.project, application: next.application, item: next.item, ref: next.project ? next.ref : undefined }, replace: true, resetScroll: false });
  };
  return (
    <SiteLayout>
      <section className="py-12 lg:py-16">
        <Container>
          <SectionHead as="h1" eyebrow="Contact" title={<span key={heading} className="subject-flash">{heading}</span>} intro={<p>Tell us what you're planning and how we can reach you.</p>} />
          <dl className="mt-6 grid gap-x-8 gap-y-2 text-sm sm:flex sm:flex-wrap">
            <div className="flex gap-2"><dt className="text-muted-foreground">Projects</dt><dd className="font-semibold">Across Malaysia</dd></div>
            <div className="flex gap-2 lg:hidden"><dt className="text-muted-foreground">Office</dt><dd className="font-semibold">Jalan Ipoh, 51200 Kuala Lumpur · <a href={DIRECTIONS_HREF} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">Directions</a></dd></div>
            <div className="flex gap-2 lg:hidden"><dt className="text-muted-foreground">Hours</dt><dd className="font-semibold">{HOURS}</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3 lg:hidden">
            <a href={PHONE_HREF} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 font-semibold hover:bg-surface"><Phone className="h-4 w-4 text-primary" aria-hidden />Call</a>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 font-semibold hover:bg-surface"><MessageCircle className="h-4 w-4 text-whatsapp" aria-hidden />WhatsApp</a>
          </div>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
            <EnquiryForm service={service} project={project} application={application} item={item} keptRef={ref} onSelection={onSelection} />
            <ul className="grid content-start gap-5">
              <Item icon={Phone} label="Telephone" href={PHONE_HREF} text={PHONE_LABEL} desktopOnly />
              <Item icon={MessageCircle} label="WhatsApp" href={wa} text={WHATSAPP_LABEL} external desktopOnly />
              <Item icon={Mail} label="Email" href={`mailto:${EMAIL}`} text={EMAIL} />
              <Item icon={MapPin} label="Address" text={ADDRESS} desktopOnly />
              <li className="-mt-3 hidden pl-14 lg:block"><a href={DIRECTIONS_HREF} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline">Get directions</a></li>
              <Item icon={Clock} label="Office hours" text={HOURS} desktopOnly />
              <Item icon={Printer} label="Fax" text={FAX_LABEL} />
              <li className="text-xs text-muted-foreground">{COMPANY} ({REGISTRATION})</li>
            </ul>
          </div>
        </Container>
      </section>
    </SiteLayout>
  );
}
