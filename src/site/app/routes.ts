import { Calculator, CalendarCheck, Envelope, FileArrowDown, FlowArrow, House, SealCheck, Stack, User, type Icon } from '@/site/lib/icons'
import { caseStudies } from '@/site/content/work'
import { links } from '@/site/content/site'

/**
 * The route registry: the one list that drives the sidebar and the phone menu.
 * The page routes themselves (case studies, ROI calculator) are in src/App.tsx.
 * A page with `section` scrolls Home to that section instead of opening a path.
 */

export type NavGroupId = 'menu' | 'discover' | 'general'

export const NAV_GROUPS: { id: NavGroupId; label: string }[] = [
  { id: 'menu', label: 'Menu' },
  { id: 'discover', label: 'Discover' },
  { id: 'general', label: 'General' },
]

export type PageRoute = {
  kind: 'page'
  id: string
  path: string
  /** Short name for the sidebar. */
  label: string
  icon: Icon
  group?: NavGroupId
  badge?: number
  /** A Home section id: the sidebar scrolls Home to it instead of opening `path`. */
  section?: string
}

export type ExternalRoute = {
  kind: 'external'
  id: string
  href: string
  label: string
  icon: Icon
  group: NavGroupId
}

export type NavEntry = PageRoute | ExternalRoute

export const pages: PageRoute[] = [
  { kind: 'page', id: 'home', path: '/', label: 'Home', icon: House, group: 'menu' },
  { kind: 'page', id: 'work', path: '/#work', label: 'Case studies', icon: FlowArrow, group: 'menu', badge: caseStudies.length, section: 'work' },
  { kind: 'page', id: 'services', path: '/#services', label: 'Services', icon: Stack, group: 'menu', section: 'services' },
  { kind: 'page', id: 'about', path: '/#about', label: 'About', icon: User, group: 'menu', section: 'about' },
  { kind: 'page', id: 'proof', path: '/#proof', label: 'Proof', icon: SealCheck, group: 'discover', section: 'proof' },
  { kind: 'page', id: 'roi', path: '/roi', label: 'ROI Calculator', icon: Calculator, group: 'discover' },
  { kind: 'page', id: 'contact', path: '/#contact', label: 'Contact', icon: Envelope, group: 'general', section: 'contact' },
]

export const externals: ExternalRoute[] = [
  { kind: 'external', id: 'cv', href: links.cv, label: 'Download CV', icon: FileArrowDown, group: 'discover' },
  { kind: 'external', id: 'call', href: links.calendly, label: 'Book a Call', icon: CalendarCheck, group: 'general' },
]

/** Sidebar entries per group, in registry order (pages first, then external links). */
export function navEntries(group: NavGroupId): NavEntry[] {
  return [...pages.filter((p) => p.group === group), ...externals.filter((e) => e.group === group)]
}

/** Where a nav entry goes: its Home section when it has one, else its page. */
export function navTarget(page: PageRoute): string {
  return page.section ? `/#${page.section}` : page.path
}
