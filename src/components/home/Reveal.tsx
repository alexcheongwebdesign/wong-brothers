import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from "react";

export const MOTION_EASE = "cubic-bezier(0.22, 0.8, 0.24, 1)";

export function motionReduced() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Content stays visible in SSR and until JS has established that it is off-screen. */
export function useReveal<T extends HTMLElement>(kind: "reveal" | "photo" = "reveal"): RefObject<T | null> {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || motionReduced()) return;
    const cls = kind === "photo" ? "motion-photo" : "motion-reveal";
    const show = () => {
      el.classList.add("is-visible");
      el.classList.remove("is-pending");
    };
    const onFocus = () => show();
    el.addEventListener("focusin", onFocus);
    const rect = el.getBoundingClientRect();
    const onScreen = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    if (onScreen && kind === "reveal") return () => el.removeEventListener("focusin", onFocus);
    el.classList.add(cls, "is-pending");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show();
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.removeEventListener("focusin", onFocus);
    };
  }, [kind]);
  return ref;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  const style = { "--reveal-delay": `${delay}ms` } as CSSProperties;
  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
}
