import type { MethodStep } from './schema'

/**
 * The live automation diagram on Home: the Healthcare Front Desk system, from a patient's form or chat
 * to a booked appointment, drawn stage by stage as the page scrolls. Every stage line is taken from the
 * case study at /case-studies/healthcare-front-desk (a demo clinic build).
 *
 * Coordinates are in the diagram's own 1200 x 600 units: the main path is the top row, the outcomes
 * the bottom row. `plane` is who moves it: `lead` = the patient or staff, `auto` = the system. `step`
 * is the method step (0, 1 or 2). Nodes are listed in build order.
 */
export type FlowPlane = 'lead' | 'auto'
export type FlowIcon = 'form' | 'email' | 'booked' | 'reminder' | 'alarm' | 'call' | 'proposal' | 'won' | 'later' | 'nurture' | 'lost'

export type FlowNode = {
  id: string
  title: string
  tag: string
  plane: FlowPlane
  icon: FlowIcon
  x: number
  y: number
  w: number
  h: number
  step: number
  /** One line for the inspector. */
  about: string
}

/** `solid` links are the main path (arrows a packet runs); `dashed` links branch out. */
export type FlowLink = { from: string; to: string; style: 'solid' | 'dashed'; label?: string }

const ROWS = [64, 376]
const box = (col: number, row: number) => ({ x: 24 + col * 200, y: ROWS[row]!, w: 156, h: 136 })

const steps: MethodStep[] = [
  { name: 'Capture', body: 'A web form or a live chat feeds one pipeline. The CRM is checked first and consent is checked per channel.' },
  { name: 'Triage', body: 'A Claude model scores urgency and confidence. Anything doubtful becomes a task for a person.' },
  { name: 'Route', body: 'Book, review or escalate. Each outcome sends staff the alert that says what to do next.' },
]

export const liveAutomation = {
  eyebrow: 'Live automation',
  titleThin: 'Form to',
  titleBold: 'fully handled lead.',
  steps,
  panel: { lead: 'Front desk', rest: 'Appointment' },
  legend: { auto: 'Automation', lead: 'Patient path' },
  zones: { booking: 'n8n + GoHighLevel', pipeline: 'Outcomes' },
  connected: 'System live',
  hint: { hover: 'Hover a stage to inspect', tap: 'Tap a stage to inspect' },
  caseStudy: { label: 'Read the case study', to: '/case-studies/healthcare-front-desk' },
  nodes: [
    { id: 'form', title: 'New Lead', tag: 'Form or live chat', plane: 'lead', icon: 'form', ...box(0, 0), step: 0, about: 'The intake form and the chat widget are two front doors into the same pipeline.' },
    { id: 'email', title: 'Dedupe Lookup', tag: 'GoHighLevel search', plane: 'auto', icon: 'email', ...box(1, 0), step: 0, about: 'The CRM is searched for an existing contact before anything is written.' },
    { id: 'booked', title: 'Consent Gate', tag: 'Checked per channel', plane: 'auto', icon: 'booked', ...box(2, 0), step: 0, about: 'Outreach goes only to channels the patient agreed to, and each channel re-checks its own consent before sending.' },
    { id: 'day', title: 'Claude Triage', tag: 'Urgency + confidence', plane: 'auto', icon: 'reminder', ...box(3, 0), step: 1, about: 'The model scores urgency and confidence. A malformed answer routes the lead to human review with confidence 0.' },
    { id: 'hour', title: 'Log + Email', tag: 'Database and patient', plane: 'auto', icon: 'alarm', ...box(4, 0), step: 1, about: 'Every lead is written to a database table, and the patient gets an email drafted for them, not a template.' },
    { id: 'call', title: 'Route by Tier', tag: 'Book, review, alert', plane: 'auto', icon: 'call', ...box(5, 0), step: 2, about: 'High urgency, low confidence and AI-booked cases each take their own path.' },
    { id: 'proposal', title: 'AI Books', tag: 'Real calendar slot', plane: 'auto', icon: 'proposal', ...box(0, 1), step: 2, about: 'The chat agent checks live availability and books a real appointment.' },
    { id: 'won', title: 'Booked Handler', tag: 'CRM, log, email', plane: 'auto', icon: 'won', ...box(1, 1), step: 2, about: 'Syncs the CRM stage, logs the event and sends the confirmation email.' },
    { id: 'later', title: 'Human Review', tag: 'Low confidence', plane: 'lead', icon: 'later', ...box(3, 1), step: 2, about: 'Low-confidence cases post to a Slack channel so staff see them the moment they happen.' },
    { id: 'nurture', title: 'Manual Sync', tag: 'Staff re-tags', plane: 'lead', icon: 'nurture', ...box(4, 1), step: 2, about: 'A staff correction flows back into the CRM and the database, which stay the system of record.' },
    { id: 'lost', title: 'Urgent Alert', tag: 'High urgency', plane: 'lead', icon: 'lost', ...box(5, 1), step: 2, about: 'High-urgency leads post to Slack with the CRM contact ID and a link, no patient details.' },
  ] satisfies FlowNode[],
  links: [
    { from: 'form', to: 'email', style: 'solid' },
    { from: 'email', to: 'booked', style: 'solid' },
    { from: 'booked', to: 'day', style: 'solid' },
    { from: 'day', to: 'hour', style: 'solid' },
    { from: 'hour', to: 'call', style: 'solid' },
    { from: 'call', to: 'proposal', style: 'dashed' },
    { from: 'call', to: 'later', style: 'dashed' },
    { from: 'call', to: 'lost', style: 'dashed' },
    { from: 'proposal', to: 'won', style: 'solid' },
    { from: 'later', to: 'nurture', style: 'solid' },
  ] satisfies FlowLink[],
}
