/** Certifications and training, word for word from the site. `href` is the issuer's verify page when there is one. */
export type Credential = { title: string; meta: string; href?: string }

export const credentialsSection = {
  title: 'Certifications & Verified Skills',
  education: 'Bachelor of Arts, Major in English · Southeastern College of Padada · 2017',
}

export const credentials: Credential[] = [
  { title: 'HighLevel CRM — Full Training', meta: 'Technical Virtual Assistants PH · May 2026', href: 'https://my-certificates.com/certificates/69fa98ebe5f6646f56d478cf' },
  { title: 'AI Automation with n8n — Full Training', meta: 'Technical Virtual Assistants PH · May 2026', href: 'https://my-certificates.com/certificates/69f4ab00cc6437df9d9f7d26' },
  { title: 'No Code Automation with Zapier — Full Training', meta: 'Technical Virtual Assistants PH · March 2026', href: 'https://my-certificates.com/certificates/69b01e1d1a2231f63bf7eeb7' },
  { title: 'No Code Automation with Make.com — Full Training', meta: 'Technical Virtual Assistants PH · April 2026', href: 'https://my-certificates.com/certificates/69cf9091395a8c8f35c7806c' },
  { title: 'Claude Code 101', meta: 'Anthropic Academy · June 25, 2026', href: 'https://verify.skilljar.com/c/4yzdksdz7b6g' },
  { title: 'Claude Code in Action', meta: 'Anthropic Education · June 26, 2026', href: 'https://verify.skilljar.com/c/rkd3mwyj8pmu' },
  { title: 'Model Context Protocol: Advanced Topics', meta: 'Anthropic Education · June 27, 2026', href: 'https://verify.skilljar.com/c/9ujm6y8iinrv' },
  { title: 'Introduction to Agent Skills', meta: 'Anthropic Education · June 27, 2026', href: 'https://verify.skilljar.com/c/u7sw5sh75c6x' },
  { title: 'Introduction to Claude Cowork', meta: 'Anthropic Education · June 26, 2026', href: 'https://verify.skilljar.com/c/eqctkrvprhk8' },
  { title: 'In Practice: AI, Testing & Best Practices', meta: 'n8n Education Team · June 21, 2026', href: 'https://learn.n8n.io/certificates/d9272f1a6b9548509b8bc81b4eaa0a2d' },
  { title: 'Prompt Engineering — Full Training', meta: 'Technical Virtual Assistants PH · April 14, 2026', href: 'https://my-certificates.com/certificates/69dde353395a8c8f35d0f4bb' },
  { title: 'WordPress Web Page Building and Maintenance', meta: 'Technical Virtual Assistants PH · May 6, 2026', href: 'https://my-certificates.com/certificates/69fac26d10b8479ec0addd3b' },
  { title: 'Masterclass Virtual Assistant (MVA) — Completion', meta: 'Surge Marketplace · May 2025 · 40 Hours' },
  { title: 'Best in Content Plan Award', meta: 'Surge Freelancing Marketplace · May 2025' },
  { title: 'DavSur Free Virtual Assistant Workshop', meta: 'Digos City · September 2025' },
  { title: 'Civil Service Eligibility — Professional Level', meta: 'CSC Region XI · Rating: 80.26% · March 2022' },
]
