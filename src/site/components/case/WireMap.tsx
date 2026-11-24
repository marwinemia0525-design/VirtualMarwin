import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Bell, CheckCircle2, Diamond, Sparkles, Square, Zap } from "lucide-react";
import "./wiremap.css";

/*
 * WireMap: a case study's system diagram, drawn from a small data model.
 * The markup is a nested ordered list (lanes > steps > branches), so the diagram is its own text
 * equivalent: screen readers read the steps, edge labels and branch labels in order.
 * CSS lays it out as a graph: horizontal rows on desktop, a vertical run on phones.
 * Text marked `extra` is wording reused from elsewhere on the page (not the block it replaces);
 * it carries data-wm-extra so the copy check can tell it apart.
 */

export type WireKind = "trigger" | "step" | "ai" | "decision" | "output" | "alert";
export type WireExit = { text: string; pending?: string; extra?: boolean };
export type WireNode = {
  title: string;
  sub?: string;
  kind?: WireKind;
  /** Label on the edge into this node (item counts, timings). */
  edge?: string;
  /** Dashed, not live: the page's own wording for why (e.g. "documented, not yet wired"). */
  pending?: string;
  /** Short side exits drawn under the node (ignored events, parked rows). */
  exits?: WireExit[];
  extra?: boolean;
  /** Branches that split from this node (decision) and rejoin at the next step. */
  branches?: WireBranch[];
};
export type WireBranch = { label?: string; steps: WireNode[]; extra?: boolean };
export type WireGroup = { group: WireBranch[]; edge?: string };
export type WireStep = WireNode | WireGroup;
export type WireLane = { title?: string; steps: WireStep[] };

const ICONS: Record<WireKind, typeof Zap> = {
  trigger: Zap,
  step: Square,
  ai: Sparkles,
  decision: Diamond,
  output: CheckCircle2,
  alert: Bell,
};

const isGroup = (s: WireStep): s is WireGroup => "group" in s;
const X = (on?: boolean) => (on ? { "data-wm-extra": "" } : {});

function Edge({ label, main, index, extra }: { label?: string; main?: boolean; index?: number; extra?: boolean }) {
  return (
    <div
      className={`wm-edge${main ? " is-main" : ""}${label ? " has-label" : ""}`}
      style={index !== undefined ? ({ "--i": index } as CSSProperties) : undefined}
    >
      {label && (
        <span className="wm-edge__label" {...X(extra)}>
          {label}
        </span>
      )}
      <i className="wm-edge__line" aria-hidden="true" />
    </div>
  );
}

function Node({ n, extra }: { n: WireNode; extra?: boolean }) {
  const kind = n.kind ?? "step";
  const Icon = ICONS[kind];
  const x = extra || n.extra;
  return (
    <div className="wm-nodewrap">
      <div className={`wm-node is-${kind}${n.pending ? " is-pending" : ""}`}>
        <div className="wm-node__head">
          <Icon className="wm-node__icon" aria-hidden="true" />
          <span className="wm-node__title" {...X(x)}>
            {n.title}
          </span>
        </div>
        {n.sub && (
          <div className="wm-node__sub" {...X(x)}>
            {n.sub}
          </div>
        )}
        {n.pending && (
          <div className="wm-node__pending" {...X(x)}>
            {n.pending}
          </div>
        )}
      </div>
      {n.exits && n.exits.length > 0 && (
        <ul className="wm-exits">
          {n.exits.map((e) => (
            <li key={e.text} className={`wm-exit${e.pending ? " is-pending" : ""}`}>
              <span {...X(extra || e.extra)}>{e.text}</span>
              {e.pending && (
                <span className="wm-exit__pending" {...X(extra || e.extra)}>
                  {e.pending}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Branches({ branches, extra }: { branches: WireBranch[]; extra?: boolean }) {
  return (
    <ol className="wm-branches">
      {branches.map((b, bi) => (
        <li key={bi} className="wm-branch">
          <ol className="wm-seq wm-seq--branch">
            {b.steps.map((n, i) => (
              <li key={n.title} className="wm-item">
                {i === 0 ? (
                  <Edge label={b.label} extra={extra || b.extra} />
                ) : (
                  <Edge label={n.edge} extra={extra || n.extra} />
                )}
                <Node n={n} extra={extra} />
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}

/* Column slots: a node is 1, a split is its node plus its longest branch, a group its longest branch. */
const slotsOf = (s: WireStep) =>
  isGroup(s)
    ? Math.max(1, ...s.group.map((b) => b.steps.length))
    : 1 + (s.branches ? Math.max(...s.branches.map((b) => b.steps.length)) : 0);

/* Balanced rows: the fewest rows of at most `max` slots, spread evenly. */
function columns(slots: number[], max: number) {
  const total = slots.reduce((a, b) => a + b, 0);
  const rows = Math.ceil(total / max);
  return Math.max(Math.ceil(total / rows), ...slots.map((s) => Math.min(s, max)));
}

function Seq({ steps, extra, counter }: { steps: WireStep[]; extra?: boolean; counter: { i: number } }) {
  const slots = steps.map(slotsOf);
  const style = { "--wm-cols": columns(slots, 5), "--wm-cols-md": columns(slots, 3) } as CSSProperties;
  return (
    <ol className="wm-seq wm-seq--main" style={style}>
      {steps.map((s, i) => {
        const showEdge = i > 0 || !!s.edge;
        const idx = showEdge ? counter.i++ : undefined;
        const slot = { "--wm-s": slots[i], "--wm-bs": slots[i] - 1 } as CSSProperties;
        if (isGroup(s)) {
          return (
            <li key={`g${i}`} className="wm-item wm-item--group" style={slot}>
              {showEdge && <Edge label={s.edge} main index={idx} extra={extra} />}
              <Branches branches={s.group} extra={extra} />
            </li>
          );
        }
        return (
          <li key={s.title} className={`wm-item${s.branches ? " wm-item--split" : ""}`} style={slot}>
            {showEdge && <Edge label={s.edge} main index={idx} extra={extra || s.extra} />}
            <Node n={s} extra={extra} />
            {s.branches && <Branches branches={s.branches} extra={extra} />}
          </li>
        );
      })}
    </ol>
  );
}

export function WireMap({
  lanes,
  label,
  extra,
  caption,
  className = "",
}: {
  lanes: WireLane[];
  /** Accessible name of the diagram. */
  label: string;
  /** The whole diagram reuses wording shown elsewhere on the page (receptionist chains). */
  extra?: boolean;
  caption?: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("is-live");
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const counter = { i: 0 };
  return (
    <figure ref={ref} className={`wm ${className}`}>
      <ol className="wm-lanes" aria-label={label}>
        {lanes.map((lane, li) => (
          <li key={li} className="wm-lane">
            {lane.title && (
              <div className="wm-lane__title" {...X(extra)}>
                {lane.title}
              </div>
            )}
            <Seq steps={lane.steps} extra={extra} counter={counter} />
          </li>
        ))}
      </ol>
      {caption && <figcaption className="wm-caption">{caption}</figcaption>}
    </figure>
  );
}
