import { asset } from "@/lib/base";
import { setLang, useLang } from "@/lib/i18n";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { contactSearch, usePageContext, whatsappHref } from "./enquiry-context";
import { GROUP_COMPANY } from "./content";
import { ADDRESS, BRAND, COMPANY, DIRECTIONS_HREF, EMAIL, HOURS, NAV, PHONE_HREF, PHONE_LABEL, REGISTRATION, SOLUTIONS } from "../home/site";

export function Wordmark({ footer = false }: { footer?: boolean }) {
  return (
    <Link to="/" aria-label={`${BRAND} home`} className="flex min-w-0 items-center gap-3 leading-none">
      <img src={asset("/images/wong-brothers-logo.svg")} alt="" width="488" height="380" className={`${footer ? "h-10" : "h-11"} w-auto shrink-0`} />
      <span className="flex flex-col gap-1">
        <span className="text-[15px] font-bold tracking-tight text-navy">{BRAND}</span>
      </span>
    </Link>
  );
}

/** Desktop "Solutions" disclosure: one compact menu for every service page. Escape and outside clicks close it. */
function SolutionsMenu() {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const active = SOLUTIONS.some((s) => path.startsWith(s.to));
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      btnRef.current?.focus();
    };
    const onDown = (e: PointerEvent) => { if (!boxRef.current?.contains(e.target as Node)) setOpen(false); };
    const onFocus = (e: FocusEvent) => { if (!boxRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open]);
  return (
    <div ref={boxRef} className="relative">
      <button ref={btnRef} type="button" aria-expanded={open} aria-controls="solutions-menu" onClick={() => setOpen((o) => !o)} className={`inline-flex min-h-11 items-center gap-1 text-sm font-medium transition-colors hover:text-foreground ${active ? "text-primary" : "text-muted-foreground"}`}>
        Solutions <ChevronDown className={`h-4 w-4 transition-transform duration-150 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div id="solutions-menu" className="menu-settle absolute left-1/2 top-full z-50 mt-2 w-[min(640px,90vw)] -translate-x-1/2 rounded-lg border border-border bg-background p-3 shadow-xl">
          <ul className="grid grid-cols-2 gap-1">
            {SOLUTIONS.map((s) => (
              <li key={s.to}>
                <Link to={s.to} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2.5 hover:bg-surface" activeProps={{ "aria-current": "page", className: "bg-ice-soft" }}>
                  <span className="block text-sm font-semibold text-foreground">{s.label}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{s.d}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const onContact = path.startsWith("/contact");
  const ctx = usePageContext();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    document.documentElement.toggleAttribute("data-menu-open", open);
    window.dispatchEvent(new CustomEvent("wb-menu", { detail: open }));
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  const close = () => setOpen(false);
  const mobileLink = "flex min-h-11 items-center text-base font-medium";
  return (
    <header className={`sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur ${scrolled ? "header-scrolled" : ""}`}>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-5">
        <Wordmark />
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          <SolutionsMenu />
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-primary", "aria-current": "page" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitch className="hidden sm:inline-flex" />
          {!onContact && (
            <Link to="/contact" search={contactSearch(ctx)} className="motion-button inline-flex min-h-11 items-center rounded-md bg-primary px-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 sm:px-4">
              <span className="sm:hidden">Quote</span><span className="hidden sm:inline">Request a quote</span>
            </Link>
          )}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-md border border-border lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden">
          <div className="mx-auto max-w-[1200px] px-5 py-2">
            <LanguageSwitch className="my-2 inline-flex sm:hidden" />
            <Link to="/" onClick={close} className={mobileLink} activeOptions={{ exact: true }} activeProps={{ className: "text-primary", "aria-current": "page" }}>Home</Link>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Solutions</p>
            <ul className="border-l-2 border-ice pl-4">
              {SOLUTIONS.map((s) => (
                <li key={s.to}>
                  <Link to={s.to} onClick={close} className={mobileLink} activeProps={{ className: "text-primary", "aria-current": "page" }}>{s.label}</Link>
                </li>
              ))}
            </ul>
            <ul className="mt-2">
              {NAV.map((n) => (
                <li key={n.to}><Link to={n.to} onClick={close} className={mobileLink} activeProps={{ className: "text-primary", "aria-current": "page" }}>{n.label}</Link></li>
              ))}
            </ul>
            <div className="mt-2 grid gap-1 border-t border-border py-3 text-sm">
              <a href={PHONE_HREF} onClick={close} className="flex min-h-11 items-center gap-2 text-base font-medium"><Phone className="h-4 w-4 text-primary" aria-hidden />Call {PHONE_LABEL}</a>
              <a href={DIRECTIONS_HREF} target="_blank" rel="noopener noreferrer" onClick={close} className="flex min-h-11 items-center gap-2 font-medium"><MapPin className="h-4 w-4 text-primary" aria-hidden />Directions to our office</a>
              <p className="flex items-center gap-2 text-muted-foreground"><Clock className="h-4 w-4 text-primary" aria-hidden />{HOURS}</p>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}


/** EN | 中文 switch. Each label is written in its own language and is never translated. */
function LanguageSwitch({ className = "" }: { className?: string }) {
  const lang = useLang();
  const opt = (l: "en" | "zh", label: string, name: string) => (
    <button
      type="button"
      lang={l === "zh" ? "zh-Hans" : "en"}
      aria-pressed={lang === l}
      aria-label={name}
      onClick={() => setLang(l)}
      className={`min-h-9 min-w-9 rounded px-2 text-sm font-semibold transition-colors ${lang === l ? "bg-navy text-navy-foreground" : "text-muted-foreground hover:text-foreground"}`}
    >
      {label}
    </button>
  );
  return (
    <div data-i18n-skip role="group" aria-label="Language / 语言" className={`items-center gap-0.5 rounded-md border border-border p-0.5 ${className}`}>
      {opt("en", "EN", "English")}
      {opt("zh", "中文", "中文（简体）")}
    </div>
  );
}

function Footer() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const onContact = path.startsWith("/contact");
  return (
    <footer id="site-footer" data-avoid-float className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-12 text-sm text-muted-foreground md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div className="space-y-3">
          <Wordmark footer />
          <p className="max-w-xs">Custom cold rooms, refrigeration systems and refrigerated warehouses across Malaysia, since 1964.</p>
          <p className="max-w-xs">Refrigerated truck bodies: our group company <a href={GROUP_COMPANY.href} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-2 hover:text-primary">{GROUP_COMPANY.name}</a>.</p>
        </div>
        <nav aria-label="Solutions" className="space-y-1">
          <p className="font-semibold text-foreground">Solutions</p>
          <ul>
            {SOLUTIONS.map((n) => (
              <li key={n.to}><Link to={n.to} className="inline-flex min-h-9 items-center hover:text-foreground">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company" className="space-y-1">
          <p className="font-semibold text-foreground">Company</p>
          <ul>
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="inline-flex min-h-9 items-center hover:text-foreground">{n.label}</Link></li>
            ))}
            {!onContact && <li><Link to="/contact" className="inline-flex min-h-9 items-center hover:text-foreground">Contact and quotes</Link></li>}
          </ul>
        </nav>
        <div className="space-y-2">
          <p className="font-semibold text-foreground">Visit or call</p>
          <p><a href={PHONE_HREF} className="hover:text-foreground">{PHONE_LABEL}</a></p>
          <p><a href={`mailto:${EMAIL}`} className="hover:text-foreground">{EMAIL}</a></p>
          <p>{ADDRESS}</p>
          <p><a href={DIRECTIONS_HREF} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-2 hover:text-primary">Directions</a></p>
          <p>{HOURS}</p>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-[1200px] px-5 py-5 text-xs text-muted-foreground">© {new Date().getFullYear()} {COMPANY} ({REGISTRATION})</p>
      </div>
    </footer>
  );
}

export function WhatsAppGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.27 11.27 0 0 0 12.05.72C5.8.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.28l5.68-1.49a11.3 11.3 0 0 0 5.77 1.47h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}

/** One floating WhatsApp shortcut, bottom right, visible from the first screen. It steps aside only for a real
 *  conflict: when a link, button or form control (or anything marked [data-avoid-float], such as the footer and the
 *  gallery) sits underneath it, while the menu is open, or while the visitor is typing. Hidden means out of the tab order.
 *  Not shown on Contact, which has its own WhatsApp link. The opening line follows the service the visitor chose. */
function FloatingWhatsApp() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const ctx = usePageContext();
  const ref = useRef<HTMLAnchorElement>(null);
  const [conflict, setConflict] = useState(false);
  const [mini, setMini] = useState(false);
  const [typing, setTyping] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const onContact = path.startsWith("/contact");
  useEffect(() => {
    if (onContact) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const btn = ref.current;
      if (!btn) return;
      // Compare against the button's footprint plus a small margin, so it never sits on a control.
      const r = btn.getBoundingClientRect();
      const m = 6;
            // Measure against the full-size footprint, not the current one, so the state does not flicker.
      const full = window.innerWidth >= 768 ? { w: 56, inset: 24 } : { w: 48, inset: 16 };
      const right = window.innerWidth - full.inset;
      const bottom = r.bottom;
      const box = { l: right - full.w - m, t: bottom - full.w - m, r: right + m, b: bottom + m };
      const overlaps = (e: DOMRect, b: typeof box) => e.width > 0 && e.height > 0 && e.right > b.l && e.left < b.r && e.bottom > b.t && e.top < b.b;
      let hit = false;
      for (const el of document.querySelectorAll<HTMLElement>("main a, main button, main input, main textarea, main select, main summary, main label, main svg[role='img'], main [role='img'], [data-avoid-float]")) {
        if (el === btn) continue;
        if (overlaps(el.getBoundingClientRect(), box)) { hit = true; break; }
      }
      // Words: test the actual line boxes of text under the button, not whole blocks.
      const textHit = (b: typeof box) => {
        for (const el of document.querySelectorAll<HTMLElement>("main h1, main h2, main h3, main h4, main p, main li, main dt, main dd, main td, main th, main figcaption, main blockquote")) {
          if (!overlaps(el.getBoundingClientRect(), b)) continue;
          const range = document.createRange();
          range.selectNodeContents(el);
          for (const line of range.getClientRects()) if (overlaps(line, b)) return true;
        }
        return false;
      };
      // Over words, tuck in to a slim tab in the page margin; if even that would cover words, step aside.
      const words = !hit && textHit(box);
      const tab = { l: window.innerWidth - 24, t: bottom - 48, r: window.innerWidth, b: bottom };
      setMini(words);
      setConflict(hit || (words && textHit(tab)));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(check); };
    schedule();
    // Content can move without a scroll (reveal animations, images loading), so recheck a few times a second.
    const t = window.setInterval(schedule, 200);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const onFocus = (e: FocusEvent) => {
      const el = e.target as HTMLElement | null;
      setTyping(!!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT"));
    };
    const onMenu = (e: Event) => setMenuOpen(!!(e as CustomEvent<boolean>).detail);
    document.addEventListener("focusin", onFocus);
    window.addEventListener("wb-menu", onMenu);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.clearInterval(t);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("focusin", onFocus);
      window.removeEventListener("wb-menu", onMenu);
    };
  }, [path, onContact]);
  if (onContact) return null;
  const hidden = conflict || typing || menuOpen;
  return (
    <a
      ref={ref}
      href={whatsappHref(ctx)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Wong Brothers Refrigeration on WhatsApp"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      inert={hidden}
      className={`floating-whatsapp fixed z-30 flex items-center justify-center rounded-full bg-whatsapp text-white shadow-lg ${mini ? "is-mini" : ""} ${hidden ? "is-hidden" : ""}`}
    >
      <WhatsAppGlyph className={mini ? "h-4 w-4" : "h-6 w-6 md:h-7 md:w-7"} />
    </a>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
