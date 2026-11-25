import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from '@/site/components/sidebar/Sidebar'
import { MobileNav } from '@/site/components/drawer/MobileNav'
import { SiteFooter } from '@/site/components/page/SiteFooter'
import { DESKTOP_QUERY, useMediaQuery } from '@/site/hooks/use-media-query'
import { useSmoothScroll } from '@/site/hooks/use-smooth-scroll'
import { caseStudies } from '@/site/content/work'
import { ShellProvider, useShell } from './shell-context'

/** Ctrl/Cmd+B collapses the desktop sidebar. */
function useShortcuts(isDesktop: boolean) {
  const { toggleCollapsed } = useShell()
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'b' || !isDesktop) return
      event.preventDefault()
      toggleCollapsed()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isDesktop, toggleCollapsed])
}

/** A new path opens at the top; a hash link is left to useHashLanding. */
function useScrollTopOnNavigate() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])
}

const HOME_TITLE = 'Automate With Marwin | AI Workflow & Automation Specialist'

/** Tab titles for the site pages (format "<Page> | Automate with Marwin"). */
const PAGE_TITLES: Record<string, string> = {
  '/case-studies': 'Case studies',
  '/services': 'Services',
  '/testimonials': 'Testimonials',
  '/about': 'About',
  '/contact': 'FAQs and contact',
  '/roi': 'Workflow ROI Estimator',
}

/** Each page and case study gets its own tab title; Home keeps the one in index.html. */
function usePageTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
    const study = caseStudies.find((c) => c.to === path)
    const page = PAGE_TITLES[path]
    if (study) document.title = `${study.title} | Automate with Marwin`
    else if (page) document.title = `${page} | Automate with Marwin`
    else if (path === '/') document.title = HOME_TITLE
  }, [pathname])
}

function Shell() {
  const isDesktop = useMediaQuery(DESKTOP_QUERY)
  const { collapsed } = useShell()
  useShortcuts(isDesktop)
  useScrollTopOnNavigate()
  usePageTitle()
  useSmoothScroll()

  return (
    <div className="app" data-sidebar={isDesktop && collapsed ? 'collapsed' : 'expanded'}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {/* One navigation, not both, so screen readers meet a single "Main" nav. */}
      {isDesktop ? <Sidebar /> : <MobileNav />}
      <main id="main" className="app-main" tabIndex={-1}>
        <div className="app-main__inner">
          <Outlet />
          <SiteFooter />
        </div>
      </main>
    </div>
  )
}

export function AppShell() {
  return (
    <ShellProvider>
      <Shell />
    </ShellProvider>
  )
}
