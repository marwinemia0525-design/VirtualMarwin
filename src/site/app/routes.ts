import { Calculator, CalendarCheck, FileArrowDown, FlowArrow, House, Question, Quotes, Stack, User, type Icon } from '@/site/lib/icons'
import { caseStudies } from '@/site/content/work'
import { links } from '@/site/content/site'

/**
 * The route registry: the one list that drives the sidebar and the phone menu.
 * The page routes themselves are in src/App.tsx. Every entry is a real path; a page also lights
 * for the paths under it (/case-studies/* lights "Case studies").
 */

export type NavGroupId = 'menu' | 'discover' | 'general'

export const NAV_GROUPS: { id: NavGroupId; label: string }[] = [
  { id: 'menu', label: 'Menu' },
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
  { kind: 'page', id: 'work', path: '/case-studies', label: 'Case studies', icon: FlowArrow, group: 'menu', badge: caseStudies.length },
  { kind: 'page', id: 'services', path: '/services', label: 'Services', icon: Stack, group: 'menu' },
  { kind: 'page', id: 'testimonials', path: '/testimonials', label: 'Testimonials', icon: Quotes, group: 'menu' },
  { kind: 'page', id: 'about', path: '/about', label: 'About', icon: User, group: 'menu' },
  { kind: 'page', id: 'contact', path: '/contact', label: 'FAQs / Contact', icon: Question, group: 'menu' },
  { kind: 'page', id: 'roi', path: '/roi', label: 'ROI Calculator', icon: Calculator, group: 'menu' },
]

export const externals: ExternalRoute[] = [
  { kind: 'external', id: 'cv', href: links.cv, label: 'Download CV', icon: FileArrowDown, group: 'general' },
  { kind: 'external', id: 'call', href: links.calendly, label: 'Book a Call', icon: CalendarCheck, group: 'general' },
]

/** Sidebar entries per group, in registry order (pages first, then external links). */
export function navEntries(group: NavGroupId): NavEntry[] {
  return [...pages.filter((p) => p.group === group), ...externals.filter((e) => e.group === group)]
}

/** The registry page a path belongs to: Home only on '/', any other page on its path and the paths under it. */
export function pageForPath(pathname: string): PageRoute | undefined {
  return pages.find((page) => (page.path === '/' ? pathname === '/' : pathname === page.path || pathname.startsWith(`${page.path}/`)))
}
