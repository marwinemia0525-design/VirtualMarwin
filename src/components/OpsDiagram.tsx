// Authored abstract diagrams for the systems grid. Decorative only:
// the step labels render as real text in the card, so the SVG is aria-hidden.
export type OpsDiagramKind =
  | "branch"
  | "route"
  | "split"
  | "gate"
  | "merge"
  | "audit"
  | "sync"
  | "pulse";

const S = { stroke: "currentColor", strokeWidth: 1.5, fill: "none" } as const;
const line = (x1: number, y1: number, x2: number, y2: number, o = 0.55, dash?: string) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} {...S} strokeOpacity={o} strokeDasharray={dash} className="diagram-line" />
);
const dot = (cx: number, cy: number, r = 7) => <circle cx={cx} cy={cy} r={r} fill="currentColor" opacity={0.9} />;
const ring = (cx: number, cy: number, r = 6) => <circle cx={cx} cy={cy} r={r} {...S} opacity={0.85} />;
const box = (x: number, y: number, w = 34, h = 30, rx = 5) => (
  <rect x={x} y={y} width={w} height={h} rx={rx} {...S} opacity={0.9} />
);

const shapes: Record<OpsDiagramKind, JSX.Element> = {
  // call in, qualify, then book or transfer, logged to a record
  branch: (
    <>
      {dot(50, 112)}
      {line(57, 112, 120, 112, 0.6)}
      {ring(128, 112)}
      {line(134, 112, 215, 70, 0.5)}
      {line(134, 112, 215, 155, 0.5)}
      {ring(222, 70)}
      {ring(222, 155)}
      {line(228, 70, 310, 112, 0.45)}
      {line(228, 155, 310, 112, 0.45)}
      {box(310, 97)}
    </>
  ),
  // form routed through a lookup and a triage node into a booking
  route: (
    <>
      {dot(60, 112)}
      {line(67, 112, 170, 70, 0.6)}
      {line(67, 112, 170, 155, 0.6)}
      {ring(178, 70)}
      {ring(178, 155)}
      {line(184, 70, 300, 112, 0.45)}
      {line(184, 155, 300, 112, 0.45)}
      {box(300, 97)}
    </>
  ),
  // one source split into parallel stages, recombined into one output
  split: (
    <>
      {dot(50, 112, 6)}
      {line(56, 112, 150, 60, 0.5)}
      {line(56, 112, 150, 112, 0.5)}
      {line(56, 112, 150, 165, 0.5)}
      {box(150, 48, 26, 24, 4)}
      {box(150, 100, 26, 24, 4)}
      {box(150, 153, 26, 24, 4)}
      {line(176, 60, 300, 112, 0.4)}
      {line(176, 112, 300, 112, 0.4)}
      {line(176, 165, 300, 112, 0.4)}
      {dot(308, 112)}
    </>
  ),
  // a line that cannot pass the human gate until approved
  gate: (
    <>
      {dot(50, 112, 6)}
      {line(56, 112, 125, 112, 0.6)}
      {ring(132, 112)}
      {line(138, 112, 195, 112, 0.55)}
      <rect x="195" y="97" width="30" height="30" rx="5" {...S} opacity={0.95} strokeDasharray="3 3" />
      <path d="M203 112 l7 7 12 -13" {...S} strokeWidth={2} opacity={0.9} />
      {line(225, 112, 300, 112, 0.5)}
      {dot(308, 112)}
    </>
  ),
  // three systems merging into one matched ledger
  merge: (
    <>
      {ring(70, 60)}
      {ring(70, 112)}
      {ring(70, 165)}
      {line(76, 60, 200, 112, 0.55)}
      {line(76, 112, 200, 112, 0.55)}
      {line(76, 165, 200, 112, 0.55)}
      {box(200, 97)}
      {line(234, 112, 330, 112, 0.6)}
      {dot(338, 112)}
    </>
  ),
  // two payment sources into an audit log with a stubbed branch
  audit: (
    <>
      {ring(60, 60)}
      {ring(60, 165)}
      {line(66, 60, 180, 112, 0.5)}
      {line(66, 165, 180, 112, 0.5)}
      {box(180, 97)}
      {line(214, 112, 300, 80, 0.5)}
      {line(214, 112, 300, 145, 0.35, "3 4")}
      <circle cx="306" cy="80" r="6" fill="currentColor" opacity={0.85} />
      <circle cx="306" cy="145" r="6" {...S} strokeDasharray="2 3" opacity={0.5} />
    </>
  ),
  // a call event syncing into a CRM record with a dedup check
  sync: (
    <>
      {dot(70, 112)}
      {line(77, 112, 180, 112, 0.6)}
      <rect x="180" y="97" width="30" height="30" rx="15" {...S} opacity={0.85} />
      {line(210, 112, 300, 112, 0.55)}
      {box(300, 90, 42, 44)}
      {line(196, 97, 196, 60, 0.4, "2 3")}
    </>
  ),
  // a steady server node with a status ring
  pulse: (
    <>
      <circle cx="200" cy="112" r="34" {...S} opacity={0.35} />
      <circle cx="200" cy="112" r="20" {...S} opacity={0.6} />
      <rect x="184" y="96" width="32" height="32" rx="5" {...S} opacity={0.95} />
      <circle cx="192" cy="104" r="2" fill="currentColor" />
      <circle cx="200" cy="104" r="2" fill="currentColor" />
      <circle cx="208" cy="104" r="2" fill="currentColor" />
    </>
  ),
};

const OpsDiagram = ({ kind }: { kind: OpsDiagramKind }) => (
  <svg viewBox="0 0 400 225" className="w-full h-full text-accent" aria-hidden="true" focusable="false">
    {shapes[kind]}
  </svg>
);

export default OpsDiagram;
