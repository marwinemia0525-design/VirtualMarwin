export type SocialLink = {
  label: string
  href: string
  external?: boolean
  icon: 'linkedin' | 'upwork' | 'email' | 'calendar'
}

export type MethodStep = { name: string; body: string }

export type Service = {
  id: string
  title: string
  summary: string
  outcome: string
  bullets: string[]
  tools: { name: string }[]
}
