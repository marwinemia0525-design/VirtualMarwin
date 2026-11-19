/** The three testimonials, word for word from the site. */
export type Testimonial = { name: string; role: string; badge?: string; content: string }

export const testimonials: Testimonial[] = [
  {
    name: 'Kuys RJ Villamer',
    role: 'Mentor — Technical Virtual Assistants PH',
    badge: 'n8n Ambassador 🇵🇭',
    content:
      'Marwin has shown strong dedication in learning automation and technical VA skills. His ability to understand workflows, build systems, and continuously improve makes him a promising automation specialist. He is reliable, resourceful, and committed to delivering quality work.',
  },
  {
    name: 'Aireen Lucero',
    role: 'Area Manager',
    content: 'Marwin applies automation directly to his role as branch manager, from streamlining QR payment processing to identifying smarter ways to run daily operations.',
  },
  {
    name: 'Rhea Caumpay',
    role: 'Owner of FJ Alde Car Trading',
    content: 'Marwin built our website and an AI agent for our Facebook page, giving us a professional online presence and a way to respond to customers automatically, any time of day.',
  },
]

export const proofSection = {
  eyebrow: 'Proof',
  titleThin: 'What people say',
  titleBold: 'about the work.',
  lede: 'Kind words from mentors and clients who reached out to work with me.',
}
