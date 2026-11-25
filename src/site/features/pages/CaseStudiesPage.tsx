import { PageHeader } from '@/site/components/page/PageHeader'
import { homeHero, homeCards } from '@/site/content/home'
import { HeroStats } from '@/site/features/home/hero/HeroStats'
import { WorkSection } from '@/site/features/home/work/WorkSection'
import { AutomationSection } from '@/site/features/home/automation/AutomationSection'
import { useHashLanding } from '@/site/hooks/use-hash-landing'
import { CallStrip } from './CallStrip'
import './pages.css'

/** /case-studies: the page head and the four verified numbers, the seven builds with their filter, the live diagram, a call. */
export default function CaseStudiesPage() {
  useHashLanding() // /case-studies#automation lands on the diagram
  return (
    <>
      <div className="pg page-top page-top--cases">
        <PageHeader level={1} id="cs-page-title" eyebrow="Case studies" titleThin="Case studies," titleBold="built and verified." lede={homeCards.work.line} />
        <HeroStats stats={homeHero.stats} />
      </div>
      <WorkSection labelledBy="cs-page-title" />
      <AutomationSection />
      <CallStrip />
    </>
  )
}
