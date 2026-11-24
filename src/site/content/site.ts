import avatarSmall from '@/assets/marwin-avatar-224.webp'
import portrait from '@/assets/marwin-about-600.webp'
import type { SocialLink } from './schema'

/** Who the site is about. The sidebar, the footer and the Contact section read these values. */
export const site = {
  name: 'Marwin G. Emia',
  brand: 'Automate with Marwin',
  /** The brand name as the sidebar logo shows it: the second part takes the accent color. */
  brandParts: ['Automate with ', 'Marwin'] as const,
  url: 'https://marwinai.com',
  role: 'AI Workflow & Automation Specialist',
  email: 'marwinemia0525@gmail.com',
  phone: '+63 930 053 1734',
  phoneHref: 'tel:+639300531734',
  location: 'Davao del Sur, Philippines',
  timeZone: 'Asia/Manila',
  timePlace: 'in Davao del Sur',
  avatarSmall,
  portrait,
} as const

export const links = {
  calendly: 'https://calendly.com/marwinemia0525/30min',
  cv: 'https://drive.google.com/file/d/1NOHqD0ggnzztQSckx_rH-0Jvh3aC3yhU/view?usp=sharing',
  linkedin: 'https://www.linkedin.com/in/marwin-emia-74a8aa366',
  upwork: 'https://www.upwork.com/freelancers/~0176000d5826043a12',
} as const

export const socials: SocialLink[] = [
  { label: 'LinkedIn', href: links.linkedin, external: true, icon: 'linkedin' },
  { label: 'Upwork', href: links.upwork, external: true, icon: 'upwork' },
  { label: 'Book a call', href: links.calendly, external: true, icon: 'calendar' },
  { label: 'Email', href: `mailto:${site.email}`, icon: 'email' },
]
