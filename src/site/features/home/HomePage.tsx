import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useHashLanding } from '@/site/hooks/use-hash-landing'
import { homeSectionList } from './sections'

/** Old long-page anchors and the page each one moved to. */
const MOVED: Record<string, string> = {
  work: '/case-studies',
  automation: '/case-studies#automation',
  services: '/services',
  proof: '/testimonials',
  manifesto: '/about',
  about: '/about',
  contact: '/contact',
}

export function HomePage() {
  const { hash } = useLocation()
  const navigate = useNavigate()
  const moved = MOVED[decodeURIComponent(hash.slice(1))]

  // A shared or bookmarked /#work (etc.) opens the page that section moved to.
  useEffect(() => {
    if (moved) navigate(moved, { replace: true })
  }, [moved, navigate])

  useHashLanding()
  if (moved) return null
  return (
    <>
      {homeSectionList.map(({ id, Component }) => (
        <Component key={id} />
      ))}
    </>
  )
}
