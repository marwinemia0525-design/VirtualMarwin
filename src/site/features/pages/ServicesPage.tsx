import { ServicesSection } from '@/site/features/home/services/ServicesSection'
import '@/site/features/home/work/work.css' // the shared section-head classes (.wk-eyebrow, .wk-title)
import './pages.css'

/** /services: the Services section as its own page (cards, the unsure-visitor cell, How we work). */
export default function ServicesPage() {
  return (
    <div className="page-top">
      <ServicesSection level={1} />
    </div>
  )
}
