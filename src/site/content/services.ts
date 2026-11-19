import type { Service } from './schema'

/**
 * The Home Services section: a stack of cards dealt onto a pile as the page scrolls.
 * The service areas are the ones listed on the site and in the project notes. Every card points at
 * the case study that shows the work.
 */
export const servicesSection = {
  eyebrow: 'Services',
  titleThin: 'Pick one',
  titleBold: 'or stack a few.',
  explore: 'See the work',
  /** The case study each card opens, by service id. */
  work: {
    crm: '/case-studies/vapi-ghl-sync',
    workflows: '/case-studies/content-pipeline',
    agents: '/case-studies/ai-receptionist',
    documents: '/case-studies/invoice-reconciliation',
    cloud: '/case-studies/dwinvideo',
  } as Record<string, string>,
}

export const services: Service[] = [
  {
    id: 'crm',
    title: 'CRM automation',
    summary: 'Pipelines, tags, forms and follow-up built in GoHighLevel, so every lead lands somewhere and gets a reply.',
    outcome: 'Leads that do not slip',
    bullets: ['Lead capture and routing', 'Duplicate-safe contact sync', 'Staff alerts that say what to do next'],
    tools: [{ name: 'GoHighLevel' }, { name: 'n8n' }, { name: 'Vapi' }],
  },
  {
    id: 'workflows',
    title: 'End-to-end workflows',
    summary: 'Workflows in n8n, Make.com and Zapier that connect the tools a team already uses.',
    outcome: 'Less manual hand-off',
    bullets: ['Approval steps where a person decides', 'Logs you can check', 'Documented so it can be maintained'],
    tools: [{ name: 'n8n' }, { name: 'Make.com' }, { name: 'Zapier' }],
  },
  {
    id: 'agents',
    title: 'Chatbots and AI agents',
    summary: 'Voice and chat agents that answer, qualify and book, with a handoff to a person when needed.',
    outcome: 'Answered at any hour',
    bullets: ['Voice and chat intake', 'Real calendar booking', 'Escalation to a human'],
    tools: [{ name: 'Vapi' }, { name: 'Claude' }, { name: 'OpenAI' }],
  },
  {
    id: 'documents',
    title: 'Document extraction',
    summary: 'AI that reads invoices, payment screenshots and forms, then writes clean rows to your sheets or CRM.',
    outcome: 'Fewer typed-in numbers',
    bullets: ['Matching against a ledger', 'Named exceptions, not vague errors', 'An audit log of what changed'],
    tools: [{ name: 'n8n' }, { name: 'Google Sheets' }, { name: 'OpenAI' }],
  },
  {
    id: 'cloud',
    title: 'Cloud organization',
    summary: 'Google Drive and Dropbox structures with naming rules and folder triggers that start the work.',
    outcome: 'Files where they belong',
    bullets: ['Folder and naming standards', 'Drop-a-file triggers', 'Handover notes'],
    tools: [{ name: 'Google Drive' }, { name: 'Dropbox' }, { name: 'n8n' }],
  },
]
