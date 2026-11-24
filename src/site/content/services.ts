import type { Service } from './schema'

/**
 * The Home Services section: five compact cards (outcome first, service as the tag), each with a
 * three-step flow, a link to the case study that shows the work and a link to book a call. Then the
 * "How we work" strip. No pricing on purpose.
 */
export const servicesSection = {
  eyebrow: 'Services',
  titleThin: 'Pick one',
  titleBold: 'or stack a few.',
  lede: 'Five kinds of work I take on. Each one links to a build that shows it.',
  explore: 'See the work',
  book: 'Book a call',
  help: {
    title: 'Not sure where to start?',
    body: 'Tell me which task eats your week. On a short call we map it and I tell you what to automate first.',
    cta: 'Book a free 30 min call',
  },
  howTitle: 'How we work',
  how: ['30 min call to map the manual work', 'Fixed quote and scope in writing', 'Build, test on real data, hand over with notes'],
}

export const services: Service[] = [
  {
    id: 'crm',
    title: 'Leads that do not slip',
    tag: 'CRM automation',
    summary: 'Pipelines, tags, forms and follow-up in GoHighLevel, so every lead lands in one place and gets a reply.',
    flow: ['Form or call', 'Dedupe in CRM', 'Staff alerted'],
    tools: [{ name: 'GoHighLevel' }, { name: 'n8n' }, { name: 'Vapi' }],
    work: '/case-studies/vapi-ghl-sync',
  },
  {
    id: 'workflows',
    title: 'Less manual hand-off',
    tag: 'End-to-end workflows',
    summary: 'Workflows in n8n, Make.com and Zapier that connect the tools your team already uses, with logs you can check.',
    flow: ['Trigger', 'Person approves', 'Done + logged'],
    tools: [{ name: 'n8n' }, { name: 'Make.com' }, { name: 'Zapier' }],
    work: '/case-studies/content-pipeline',
  },
  {
    id: 'agents',
    title: 'Answered at any hour',
    tag: 'Chatbots and AI agents',
    summary: 'Voice and chat agents that answer, qualify and book, then hand off to a person when it matters.',
    flow: ['Call or chat', 'AI qualifies', 'Booked or transferred'],
    tools: [{ name: 'Vapi' }, { name: 'Claude' }, { name: 'OpenAI' }],
    work: '/case-studies/ai-receptionist',
  },
  {
    id: 'documents',
    title: 'Fewer typed-in numbers',
    tag: 'Document extraction',
    summary: 'AI reads invoices, payment screenshots and forms, then writes clean rows to your sheets or CRM.',
    flow: ['Invoice in', 'Matched to ledger', 'Exception named'],
    tools: [{ name: 'n8n' }, { name: 'Google Sheets' }, { name: 'OpenAI' }],
    work: '/case-studies/invoice-reconciliation',
  },
  {
    id: 'files',
    title: 'Files where they belong',
    tag: 'File and folder automation',
    summary: 'Drop a file in a folder and the work starts: renamed, sorted, logged.',
    flow: ['File dropped', 'Renamed + sorted', 'Logged'],
    tools: [{ name: 'Google Drive' }, { name: 'Dropbox' }, { name: 'n8n' }],
    work: '/case-studies/dwinvideo',
  },
]
