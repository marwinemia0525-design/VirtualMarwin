import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { caseStudies } from "@/site/content/work";
import type { Shot } from "./shots";
import "./case.css";

export const CALENDLY = "https://calendly.com/marwinemia0525/30min";

/* Page frame: the back link and the column every case study sits in. */
export function CasePage({
  children,
  back = "Back to portfolio",
  backTo = "/case-studies",
  className = "",
}: {
  children: ReactNode;
  back?: string;
  backTo?: string;
  className?: string;
}) {
  return (
    <article className={`cx ${className}`}>
      <Link to={backTo} className="cx-back">
        <ArrowLeft aria-hidden="true" /> {back}
      </Link>
      {children}
    </article>
  );
}

export function CaseEyebrow({ children, as: Tag = "p" }: { children: ReactNode; as?: "p" | "span" | "h3" }) {
  return (
    <Tag className="cx-eyebrow">
      <span>{children}</span>
      <i aria-hidden="true" />
    </Tag>
  );
}

/* Hero: mono eyebrow, a thin line over a bold line, the lede in ink-2. */
export function CaseHero({
  eyebrow,
  title,
  accent,
  children,
  after,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  accent: ReactNode;
  children: ReactNode;
  after?: ReactNode;
}) {
  return (
    <header className="cx-hero">
      <CaseEyebrow>{eyebrow}</CaseEyebrow>
      <h1 className="cx-title">
        <span>{title}</span>{" "}
        <b>{accent}</b>
      </h1>
      <p className="cx-lede">{children}</p>
      {after}
    </header>
  );
}

export function CaseSection({
  eyebrow,
  title,
  lede,
  children,
  className = "",
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`cx-sec ${className}`}>
      <header className="cx-sec__head">
        <CaseEyebrow>{eyebrow}</CaseEyebrow>
        <h2 className="cx-h2">{title}</h2>
        {lede && <p className="cx-p cx-sec__lede">{lede}</p>}
      </header>
      {children}
    </section>
  );
}

/* Stat strip: big Geist numerals, mono units and labels, hairlines between cells. */
export type CaseStatItem = { value: string; unit: string; label: string };
export function CaseStats({ items }: { items: CaseStatItem[] }) {
  return (
    <div className="cx-stats" style={{ "--n": items.length } as CSSProperties}>
      {items.map((s) => (
        <div key={s.label} className="cx-stat">
          <div className="cx-stat__value">
            {s.value}
            {s.unit && <span className="cx-stat__unit">{s.unit}</span>}
          </div>
          <div className="cx-stat__label">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

/* Screenshot grid: 16:10 frames, responsive sources, a <dialog> lightbox for the full image. */
export type CaseShot = { image: Shot; title: string; text: string };
export function CaseGallery({ items, cols = 3 }: { items: CaseShot[]; cols?: 2 | 3 }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open !== null && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [open]);

  const sizes =
    cols === 3
      ? "(min-width: 1280px) 340px, (min-width: 1024px) 30vw, (min-width: 640px) 48vw, 100vw"
      : "(min-width: 1280px) 520px, (min-width: 640px) 48vw, 100vw";
  const current = open !== null ? items[open] : null;

  return (
    <>
      <ul className={`cx-gallery cx-gallery--${cols}`}>
        {items.map((s, i) => (
          <li key={s.title}>
            <a
              href={s.image.full}
              target="_blank"
              rel="noopener noreferrer"
              className="cx-shot"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                setOpen(i);
              }}
            >
              <span className="cx-shot__frame">
                <img
                  src={s.image.src}
                  srcSet={s.image.srcSet}
                  sizes={sizes}
                  width={s.image.width}
                  height={s.image.height}
                  alt={s.title}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="cx-shot__body">
                <h3 className="cx-shot__title">{s.title}</h3>
                <p className="cx-shot__text">{s.text}</p>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {current && (
        <dialog
          ref={dialog}
          className="cx-lightbox"
          aria-label={current.title}
          onClose={() => setOpen(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) dialog.current?.close();
          }}
        >
          <button type="button" className="cx-lightbox__close" aria-label="Close image" onClick={() => dialog.current?.close()}>
            <X aria-hidden="true" />
          </button>
          <img src={current.image.full} width={current.image.width} height={current.image.height} alt={current.title} />
        </dialog>
      )}
    </>
  );
}

/* The page's own call to action, restyled. Text and target come from each page unchanged. */
export function CaseCTA({
  title,
  children,
  to,
  label,
  note,
}: {
  title: ReactNode;
  children: ReactNode;
  to: string;
  label: string;
  note?: ReactNode;
}) {
  return (
    <section className="cx-cta">
      <h2 className="cx-cta__title">{title}</h2>
      <p className="cx-p cx-cta__text">{children}</p>
      <Link to={to} className="cx-btn">
        {label} <ArrowRight aria-hidden="true" />
      </Link>
      {note && <p className="cx-note cx-cta__note">{note}</p>}
    </section>
  );
}

/* Shared close of every case study: book a call, the next case (wraps around), all case studies. */
export function CaseFooter() {
  const { pathname } = useLocation();
  const i = caseStudies.findIndex((c) => c.to === pathname);
  const next = caseStudies[(i + 1) % caseStudies.length];
  return (
    <nav className="cx-foot" aria-label="More case studies" data-case-footer="">
      <Link to={next.to} className="cx-foot__next">
        <span className="cx-foot__kicker">Next case study:</span>{" "}
        <span className="cx-foot__title">{next.title}</span>
        <ArrowRight className="cx-foot__arrow" aria-hidden="true" />
      </Link>
      <div className="cx-foot__actions">
        <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="cx-btn">
          Book a free 30 min call <ArrowUpRight aria-hidden="true" />
        </a>
        <Link to="/case-studies" className="btn-line cx-btn-line">
          All case studies
        </Link>
      </div>
    </nav>
  );
}
