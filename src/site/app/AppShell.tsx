import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from '@/site/components/sidebar/Sidebar'
import { MobileNav } from '@/site/components/drawer/MobileNav'
import { SiteFooter } from '@/site/components/page/SiteFooter'
import { DESKTOP_QUERY, useMediaQuery } from '@/site/hooks/use-media-query'
import { useSmoothScroll } from '@/site/hooks/use-smooth-scroll'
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
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
}

function Shell() {
  const isDesktop = useMediaQuery(DESKTOP_QUERY)
  const { collapsed } = useShell()
  useShortcuts(isDesktop)
  useScrollTopOnNavigate()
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
