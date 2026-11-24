import { site } from './site'

/** About copy: the two bio paragraphs and the roles, word for word from the site. */
export const aboutSection = {
  eyebrow: 'About',
  titleThin: "Hi, I'm",
  titleBold: 'Marwin Emia.',
  sub: 'Automation Consultant for Agencies & Service Businesses',
  lead: "I'm Marwin Emia, an AI & Workflow Automation Specialist building multi-step pipelines with n8n, Make.com, Zapier, GoHighLevel, and AI integrations (ChatGPT, Claude, Gemini, Grok), from lead capture flows and CRM automations to full operational systems.",
  leadQuiet:
    "That judgment is already running in production. At Desmark Digos, I built and maintain a live payment monitoring system: five interconnected n8n workflows that classify incoming payment screenshots with AI, cross-check them against a Google Sheets aging ledger, and alert collectors in real time. It's not a demo, it's the system my own branch runs on every day.",
  picture: { src: site.portrait, alt: 'Marwin G. Emia - AI Automation Specialist', width: 600, height: 800 },
}

export const roles = [
  {
    title: 'AI Workflow & Automation Specialist', company: 'Tara Ai Community (formerly Technical Virtual Assistants PH)', period: '2025 to Present',
    description:
      'Building AI-powered automation workflows for businesses using no-code and low-code platforms, backed by a community of TechVA experts across diverse fields, accessible 24/7 through our exclusive Zoom tambayan, and personally mentored by RJ Villamer, the first n8n Ambassador in the Philippines.',
  },
  {
    title: 'Branch Manager & Operations Lead', company: 'Desmark Corp & Premio Corp', period: '2017 to 2024',
    description:
      'Managed full branch operations for 7+ years across multiple locations, exceeding sales targets and improving collection efficiency by up to 10% through process optimization.',
  },
]
