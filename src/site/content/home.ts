/**
 * Home page copy. The hero pairs a thin line with a bold one, each sized in `cqi` in
 * features/home/hero/hero.css so it fills the column: re-measure both when you change the words.
 */
export const homeHero = {
  headlineThin: 'I automate the busywork',
  headlineBold: 'in service businesses.',
  /** Where each line breaks on phones (the words stay the same: these split the two lines above). */
  phoneLines: { thin: ['I automate', 'the busywork'], bold: ['in service', 'businesses.'] },
  subhead: 'Automation consultant for agencies and service businesses.',
  cta: { label: 'Book a free 30 min call', note: 'Opens Calendly in a new tab' },
  secondary: { label: 'or see the case studies', to: '/case-studies' },
  /** Verified numbers only. `value` counts up once on load; `prefix` / `suffix` frame it. */
  stats: [
    { value: 50, suffix: '+', label: 'workflows built' },
    { value: 2600, suffix: '+', label: 'executions' },
    { value: 0.1, decimals: 1, suffix: '%', label: 'failure rate' },
    { value: 7, label: 'case studies' },
  ] as HeroStat[],
  /** The signature panel: one real submission through the healthcare front desk, from its execution log. */
  trace: {
    live: 'Live',
    title: 'execution log',
    source: 'healthcare-front-desk',
    caption: 'One real submission. No human touched it.',
    link: 'See the case study',
    to: '/case-studies/healthcare-front-desk',
    lines: [
      ['00.0s', 'patient submits form'],
      ['00.4s', 'webhook > normalize > consent gate ✓'],
      ['02.1s', 'CRM dedupe lookup ✓ contact resolved'],
      ['06.8s', 'Claude triage ✓ urgency=high'],
      ['09.3s', 'CRM updated ✓ tagged "Ready to Book"'],
      ['24.6s', 'outreach email sent ✓'],
      ['29.8s', 'front desk alerted ✓'],
    ] as [string, string][],
  },
}

/** The "Tools I work with" strip under the hero: plain wordmarks, no logos. */
export const homeTools = {
  eyebrow: 'Stack',
  title: 'Tools I work with',
  /** Logos scroll right to left. `icon` is a file in public/icons/ (Simple Icons, CC0); GoHighLevel uses its own image. */
  items: [
    { name: 'n8n', icon: 'n8n' },
    { name: 'Make.com', icon: 'make' },
    { name: 'Zapier', icon: 'zapier' },
    { name: 'GoHighLevel', icon: 'ghl' },
    { name: 'Claude', icon: 'claude' },
    { name: 'OpenAI', icon: 'openai' },
    { name: 'Gemini', icon: 'googlegemini' },
    { name: 'Vapi', icon: 'vapi' },
    { name: 'ElevenLabs', icon: 'elevenlabs' },
    { name: 'Airtable', icon: 'airtable' },
    { name: 'Supabase', icon: 'supabase' },
    { name: 'Google Workspace', icon: 'google' },
    { name: 'Google Sheets', icon: 'googlesheets' },
    { name: 'Slack', icon: 'slack' },
    { name: 'Telegram', icon: 'telegram' },
    { name: 'WhatsApp', icon: 'whatsapp' },
    { name: 'Stripe', icon: 'stripe' },
    { name: 'Calendly', icon: 'calendly' },
    { name: 'Twilio', icon: 'twilio' },
    { name: 'WordPress', icon: 'wordpress' },
  ],
}

/** The five cards under the tools strip: one per page. The Services card lists the service tags. */
export const homeCards = {
  heading: 'Explore the site',
  work: { title: 'Case studies', line: '7 automation builds, each with what is verified and what is not.', to: '/case-studies' },
  services: { title: 'Services', to: '/services' },
  about: { title: 'About', line: 'Nine years in branch operations before automation.', to: '/about' },
  testimonials: { title: 'Testimonials', to: '/testimonials' },
  roi: { title: 'ROI calculator', line: 'See what a manual task really costs you.', to: '/roi' },
}

export type HeroStat = { value: number; decimals?: number; prefix?: string; suffix?: string; label: string }

/**
 * The statement before About: its words light up in reading order as the page scrolls.
 * A string is plain words; `{ key }` is a keyword (kept for the data shape, set like the rest).
 * This is the validated "what sets me apart" line, word for word.
 */
export type ManifestoPart = string | { key: string }

export const homeManifesto = {
  eyebrow: 'Judgment earned on the floor',
  parts: [
    'What sets me apart is where that',
    { key: 'instinct' },
    'comes from: I spent 7+ years running full branch',
    { key: 'operations,' },
    'budgets, staff, collections, and reporting, before I ever touched a workflow tool. I know what a business actually needs',
    { key: 'automated,' },
    'because I used to be the one drowning in the',
    { key: 'manual' },
    'version of the work.',
  ] satisfies ManifestoPart[],
}
