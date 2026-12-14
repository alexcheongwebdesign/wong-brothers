import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export type GalleryPhoto = { src: string; caption: string; alt: string };

function useSwipe(onPrev: () => void, onNext: () => void) {
  const start = useRef<number | null>(null);
  return {
    onPointerDown: (e: PointerEvent) => { start.current = e.clientX; },
    onPointerUp: (e: PointerEvent) => {
      if (start.current === null) return;
      const dx = e.clientX - start.current;
      start.current = null;
      if (Math.abs(dx) > 40) (dx > 0 ? onPrev : onNext)();
    },
    onPointerCancel: () => { start.current = null; },
  };
}

const ctrl = "flex h-11 w-11 items-center justify-center rounded-md bg-background/90 text-foreground shadow-sm hover:bg-background";

/** Manual photo viewer: thumbnails, previous/next, swipe, arrow keys, enlarge with Escape and focus return. No autoplay. */
export function Gallery({ photos, label, dark = false }: { photos: GalleryPhoto[]; label: string; dark?: boolean }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState<"next" | "prev">("next");
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const n = photos.length;
  const prev = () => { setDir("prev"); setI((v) => (v - 1 + n) % n); };
  const next = () => { setDir("next"); setI((v) => (v + 1) % n); };
  const swipe = useSwipe(prev, next);
  const item = photos[i] ?? photos[0]!;

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
  };
  const close = () => {
    setOpen(false);
    openerRef.current?.focus();
  };

  return (
    <div data-avoid-float aria-roledescription="carousel" aria-label={label} onKeyDown={onKey}>
      <div className="relative" {...swipe}>
        <button
          ref={openerRef}
          type="button"
          onClick={() => setOpen(true)}
          className="group block w-full touch-pan-y overflow-hidden rounded-lg bg-muted"
          aria-label={`Enlarge photo: ${item.caption}`}
        >
          <img key={item.src} src={item.src} alt={item.alt} loading="lazy" decoding="async" width="1170" height="660" draggable={false} data-dir={dir} className="gallery-image aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
          <span className={`absolute right-3 top-3 ${ctrl}`}><Expand className="h-5 w-5" aria-hidden /></span>
        </button>
        <button type="button" onClick={prev} aria-label="Previous photo" className={`absolute left-3 top-1/2 -translate-y-1/2 ${ctrl}`}><ChevronLeft className="h-5 w-5" aria-hidden /></button>
        <button type="button" onClick={next} aria-label="Next photo" className={`absolute right-3 top-1/2 -translate-y-1/2 ${ctrl}`}><ChevronRight className="h-5 w-5" aria-hidden /></button>
      </div>
      <p className={`mt-3 flex items-baseline gap-3 text-sm font-medium ${dark ? "text-navy-foreground" : "text-foreground"}`} aria-live="polite">
        <span className={`shrink-0 whitespace-nowrap tabular-nums ${dark ? "text-navy-muted" : "text-muted-foreground"}`}>{i + 1} / {n}</span>
        {item.caption}
      </p>
      <ul className="mt-3 grid grid-cols-6 gap-2">
        {photos.map((p, idx) => (
          <li key={p.src}>
            <button
              type="button"
              onClick={() => { setDir(idx < i ? "prev" : "next"); setI(idx); }}
              aria-label={`Show photo ${idx + 1}: ${p.caption}`}
              aria-current={idx === i}
              className={`block w-full overflow-hidden rounded-md opacity-55 transition-opacity hover:opacity-100 aria-[current=true]:opacity-100 aria-[current=true]:ring-2 ${dark ? "ring-ice" : "ring-primary"}`}
            >
              <img src={p.src} alt="" loading="lazy" decoding="async" width="200" height="140" className="aspect-[4/3] w-full object-cover" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => { if (open) close(); }}
        onCancel={(e) => { e.preventDefault(); close(); }}
        onKeyDown={(e) => { e.stopPropagation(); onKey(e); }}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        aria-label={`Enlarged photo: ${item.caption}`}
        className="m-auto w-[min(96vw,1200px)] max-w-none bg-transparent p-0 backdrop:bg-foreground/85"
      >
        <div className="relative" {...swipe}>
          <img src={item.src} alt={item.alt} draggable={false} className="max-h-[80vh] w-full touch-pan-y rounded-lg object-contain" />
          <button type="button" onClick={close} aria-label="Close enlarged photo" className={`absolute right-3 top-3 ${ctrl}`}><X className="h-5 w-5" aria-hidden /></button>
          <button type="button" onClick={prev} aria-label="Previous photo" className={`absolute left-3 top-1/2 -translate-y-1/2 ${ctrl}`}><ChevronLeft className="h-5 w-5" aria-hidden /></button>
          <button type="button" onClick={next} aria-label="Next photo" className={`absolute right-3 top-1/2 -translate-y-1/2 ${ctrl}`}><ChevronRight className="h-5 w-5" aria-hidden /></button>
        </div>
        <p className="mt-3 text-center text-sm text-background">{i + 1} / {n} · {item.caption}</p>
      </dialog>
    </div>
  );
}
