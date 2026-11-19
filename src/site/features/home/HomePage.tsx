import { useHashLanding } from '@/site/hooks/use-hash-landing'
import { homeSectionList } from './sections'

export function HomePage() {
  useHashLanding()
  return (
    <>
      {homeSectionList.map(({ id, Component }) => (
        <Component key={id} />
      ))}
    </>
  )
}
