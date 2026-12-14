import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { WHATSAPP_HREF } from "../home/site";
import { APP_ASK, APPLICATIONS, isAppKey, isServiceKey, projectById, SERVICE_ASK, SERVICE_HEADING, SERVICE_SUMMARY, SERVICES, techItem, type AppKey, type Ask, type ServiceKey } from "./content";

// Shared enquiry context: what a visitor has explicitly chosen (service, application, project, technical
// item), so the header Quote button, the WhatsApp shortcut and the form all start from the same place.
// Generic pages stay neutral. Only public choices go in links: never names or anything typed.

/** `ref: "kept"` records that the buyer chose to keep a project as background after switching service. */
export type EnquiryContext = { service?: ServiceKey | undefined; application?: AppKey | undefined; project?: string | undefined; item?: string | undefined; ref?: "kept" | undefined };

const SERVICE_PHRASE: Record<Exclude<ServiceKey, "unsure">, string> = {
  "cold-room": "a cold room",
  warehouse: "a refrigerated warehouse or cold store",
  system: "a refrigeration system",
  process: "a water chiller or process cooling",
  specialist: "a clean room or specialist space",
  technical: "panels, doors or windows",
  support: "maintenance for an existing system",
};

const NEUTRAL = "Hi Wong Brothers Refrigeration, I'd like to ask about a project. What details do you need for a quote?";

/** The opening line, from the most specific explicit choice: a project to copy, a named product or need,
 *  an industry, then the service. Nothing the buyer has not chosen is assumed. */
export function openingLine(ctx: EnquiryContext = {}) {
  const p = projectById(ctx.project);
  const item = techItem(ctx.item);
  const app = APPLICATIONS.find((a) => a.key === ctx.application);
  const own = (): string => {
    if (item) return item.kind === "product" ? `Hi Wong Brothers, could you quote for ${item.quote}? What details do you need?` : `Hi Wong Brothers, I'm planning ${item.quote}. What details do you need for a quote?`;
    if (app && (!ctx.service || app.service === ctx.service)) return `Hi Wong Brothers, I'm planning ${app.phrase}. What details do you need for a quote?`;
    if (ctx.service && ctx.service !== "unsure") return `Hi Wong Brothers, I'm asking about ${SERVICE_PHRASE[ctx.service]}. What details do you need for a quote?`;
    return NEUTRAL;
  };
  if (!p) return own();
  // The buyer switched to another service: the project is only background, and only once they keep it.
  if (ctx.service && ctx.service !== p.type) {
    return ctx.ref === "kept" ? own().replace(/ What details/, ` As background, I saw your ${p.ref}. What details`) : own();
  }
  return `Hi Wong Brothers, I'm planning something similar to your ${p.ref}. What details do you need for a quote?`;
}

/** The form's one question, most specific first: item, industry, service. */
export function askFor(ctx: EnquiryContext): Ask {
  const item = techItem(ctx.item);
  if (item) return item.ask;
  const app = ctx.application ? APP_ASK[ctx.application] : undefined;
  if (app) return app;
  return SERVICE_ASK[ctx.service ?? "unsure"];
}

/** The Contact heading. */
export function headingFor(ctx: EnquiryContext): string {
  const item = techItem(ctx.item);
  if (item) return `Request a quote for ${item.quote}`;
  return SERVICE_HEADING[ctx.service ?? "unsure"];
}

/** The "You're asking about" line for a service chosen on its own. */
export function serviceSummary(key: ServiceKey | "") {
  return (key && SERVICE_SUMMARY[key]) || SERVICES.find((x) => x.key === key)?.label;
}

export function whatsappHref(ctx: EnquiryContext = {}) {
  return `${WHATSAPP_HREF}?text=${encodeURIComponent(openingLine(ctx))}`;
}

/** Search params for a /contact link, dropping empty values. */
export function contactSearch(ctx: EnquiryContext): Record<string, string> {
  const out: Record<string, string> = {};
  if (ctx.service) out["service"] = ctx.service;
  if (ctx.application) out["application"] = ctx.application;
  if (ctx.project) out["project"] = ctx.project;
  if (ctx.item) out["item"] = ctx.item;
  if (ctx.project && ctx.ref) out["ref"] = ctx.ref;
  return out;
}

const PAGE_DEFAULT: [string, EnquiryContext][] = [
  ["/cold-rooms", { service: "cold-room" }],
  ["/warehouses", { service: "warehouse" }],
  ["/refrigeration-systems", { service: "system" }],
  ["/specialist", { service: "specialist" }],
  ["/technical", { service: "technical" }],
];

function readSection(el: Element): EnquiryContext {
  const d = (el as HTMLElement).dataset;
  return {
    service: isServiceKey(d["enquiryService"]) ? d["enquiryService"] : undefined,
    application: isAppKey(d["enquiryApplication"]) ? d["enquiryApplication"] : undefined,
    project: projectById(d["enquiryProject"])?.id,
    item: techItem(d["enquiryItem"])?.id,
  } as EnquiryContext;
}

const MARKED = "[data-enquiry-service]";
/** Sections that fill the reading area. Cards in a grid carry data-enquiry-explicit and are never inferred. */
const SCROLLABLE = "main [data-enquiry-service]:not([data-enquiry-explicit])";

/** The innermost marked section spanning the middle of the screen, or null. */
function sectionAtCentre(): EnquiryContext | null {
  const y = window.innerHeight / 2;
  let best: Element | null = null;
  for (const el of document.querySelectorAll(SCROLLABLE)) {
    const r = el.getBoundingClientRect();
    if (r.top <= y && r.bottom >= y && (!best || best.contains(el))) best = el;
  }
  return best ? readSection(best) : null;
}

/**
 * The enquiry context for where the visitor is, in this order:
 * 1. What they explicitly chose on this page: the section or card a deep link (#hash) lands on, or a card
 *    they clicked or tabbed into. It holds until that element leaves the screen.
 * 2. On a case page, that case.
 * 3. The full-width section filling the middle of the screen. Cards in a grid never count here, so a
 *    neighbouring product or another customer's project is never guessed from scroll position.
 * 4. The page's own service; Home, Projects, About and Contact stay neutral.
 */
export function usePageContext(): EnquiryContext {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const hash = useRouterState({ select: (s) => s.location.hash });
  const [explicit, setExplicit] = useState<{ el: Element; ctx: EnquiryContext } | null>(null);
  const [section, setSection] = useState<EnquiryContext | null>(null);

  // 1a. Deep link: the marked element the hash points into.
  useEffect(() => {
    setExplicit(null);
    const id = (hash || window.location.hash).replace(/^#/, "");
    if (!id) return;
    const t = window.setTimeout(() => {
      const el = document.getElementById(decodeURIComponent(id))?.closest(MARKED);
      if (el) setExplicit({ el, ctx: readSection(el) });
    }, 0);
    return () => window.clearTimeout(t);
  }, [path, hash]);

  // 1b. A click or keyboard focus inside a marked card or section.
  useEffect(() => {
    const choose = (e: Event) => {
      const el = (e.target as Element | null)?.closest?.(`main ${MARKED}`);
      if (el) setExplicit({ el, ctx: readSection(el) });
    };
    document.addEventListener("pointerdown", choose);
    document.addEventListener("focusin", choose);
    return () => {
      document.removeEventListener("pointerdown", choose);
      document.removeEventListener("focusin", choose);
    };
  }, [path]);

  // 1c. Forget the choice once it is off screen, so it never goes stale.
  useEffect(() => {
    if (!explicit) return;
    // Only after it has been on screen: a deep link's own scroll can land after the first report.
    let seen = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e) return;
      if (e.isIntersecting) seen = true;
      else if (seen) setExplicit(null);
    });
    io.observe(explicit.el);
    return () => io.disconnect();
  }, [explicit]);

  // 3. Scroll position, sections only.
  useEffect(() => {
    setSection(null);
    if (!document.querySelector(SCROLLABLE)) return;
    let raf = 0;
    const update = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setSection(sectionAtCentre())); };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [path]);

  if (explicit) return explicit.ctx;
  const p = projectById(path.match(/^\/projects\/([^/]+)/)?.[1]);
  if (p) return { service: p.type, application: p.application, project: p.id };
  if (section) return section;
  return PAGE_DEFAULT.find(([prefix]) => path.startsWith(prefix))?.[1] ?? {};
}

// In-memory draft of the enquiry form. Survives moving between pages and Back/Forward within the
// site; gone on reload. Never written to the URL or to storage.
export const DRAFT: Record<string, string> = {};
export function clearDraft() {
  for (const k of Object.keys(DRAFT)) delete DRAFT[k];
}
