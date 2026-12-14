import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/**
 * An open/close panel with a short height animation and a rotating chevron. Focus stays on the trigger.
 * Opens by itself when the page is entered at one of its ids (#hash), so deep links land on the answer.
 * Reduced motion: changes are immediate (see .disclosure-panel in styles.css).
 */
export function Disclosure({ id, summary, children, className = "", triggerClassName = "", panelClassName = "", ids = [], defaultOpen = false, onToggle }: {
  id?: string; summary: ReactNode; children: ReactNode; className?: string; triggerClassName?: string; panelClassName?: string;
  /** Extra hashes that should open this panel, e.g. the ids of items inside it. */
  ids?: string[]; defaultOpen?: boolean; onToggle?: (open: boolean) => void;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const check = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (h && (h === id || ids.includes(h))) {
        setOpen(true);
        // Let the panel finish opening (260ms, or at once with reduced motion) before scrolling to the exact target.
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.setTimeout(() => document.getElementById(h)?.scrollIntoView({ block: "start" }), reduce ? 30 : 320);
      }
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const toggle = () => setOpen((o) => { onToggle?.(!o); return !o; });
  return (
    <div ref={root} id={id} className={`scroll-mt-24 ${className}`} data-open={open || undefined}>
      <button type="button" aria-expanded={open} aria-controls={panelId} onClick={toggle} className={`group flex w-full items-center justify-between gap-4 text-left ${triggerClassName}`}>
        {summary}
        <ChevronDown className="disclosure-chevron h-5 w-5 shrink-0" aria-hidden />
      </button>
      <div id={panelId} className="disclosure-panel" data-open={open || undefined} inert={!open}>
        <div className="min-h-0 overflow-hidden"><div className={panelClassName}>{children}</div></div>
      </div>
    </div>
  );
}
