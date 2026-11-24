export type SocialLink = {
  label: string
  href: string
  external?: boolean
  icon: 'linkedin' | 'upwork' | 'email' | 'calendar'
}

export type MethodStep = { name: string; body: string }

export type Service = {
  id: string
  /** The outcome, as the card's title. */
  title: string
  /** The service, as the card's tag. */
  tag: string
  summary: string
  /** Three short steps, drawn as a mono flow on the card. */
  flow: [string, string, string]
  tools: { name: string }[]
  /** The case study that shows this kind of work. */
  work: string
}
