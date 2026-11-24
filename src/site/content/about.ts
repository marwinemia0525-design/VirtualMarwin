import { site } from './site'

/** About copy: the bio and the roles, matched to the Master Resume 2026 v5 (Nov 2026). */
export const aboutSection = {
  eyebrow: 'About',
  titleThin: "Hi, I'm",
  titleBold: 'Marwin Emia.',
  sub: 'Automation Consultant for Agencies & Service Businesses',
  lead: "I'm Marwin Emia, an AI & Workflow Automation Specialist building multi-step pipelines with n8n, Make.com, Zapier, GoHighLevel, and AI integrations (ChatGPT, Claude, Gemini, Grok), from lead capture flows and CRM automations to full operational systems.",
  leadQuiet:
    "That judgment has been tested in production. At Desmark Digos, I built and ran the branch's payment monitoring system: five published n8n workflows that read customer payment screenshots, classified them with AI, cross-checked them against a Google Sheets aging ledger, and alerted collectors on Telegram. It ran on real traffic while I managed the branch.",
  picture: { src: site.portrait, alt: 'Marwin G. Emia - AI Automation Specialist', width: 600, height: 800 },
}

export const roles = [
  {
    title: 'AI Automation Specialist (Freelance)',
    company: 'Automate With Marwin',
    period: '2025 to Present',
    description:
      'Design, build and maintain automation projects across n8n, Make.com, Zapier and GoHighLevel for client and self directed work. Integrate AI (Claude, OpenAI, Gemini) and external tools via REST APIs and webhooks, and document every build with SOPs and process maps for clean handover.',
  },
  {
    title: 'Administrative Officer II',
    company: 'Department of Education, Division of Davao del Sur',
    period: 'Sept 2026 to Present',
    description:
      'Personnel records, property custodianship, compliance deadlines and finance reporting for a public school, run to government audit standards.',
  },
  {
    title: 'Branch Manager and Collection Manager',
    company: 'Desmark Corporation, Digos Branch',
    period: 'July 2023 to Sept 2026',
    description:
      'Managed full branch operations including collections, sales and customer service. Improved collection efficiency by up to 10% by redesigning the follow up process, and built the branch payment monitoring system on n8n.',
  },
  {
    title: 'Credit Investigator to Branch Manager',
    company: 'Premio Corporation, Matina Branch',
    period: 'Oct 2017 to July 2023',
    description:
      'Promoted through three roles over six years: Credit Investigator and Collection Officer, Branch Officer in Charge, then Branch Manager. Oversaw branch operations, staff supervision and financial reporting.',
  },
]
