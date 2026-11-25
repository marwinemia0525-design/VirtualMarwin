import { AboutSection } from '@/site/features/home/about/AboutSection'
import { ManifestoSection } from '@/site/features/home/manifesto/ManifestoSection'
import '@/site/features/home/work/work.css' // the shared section-head classes (.wk-eyebrow, .wk-title)
import './pages.css'

/** /about: the About section with the "What sets me apart" statement right under its head. */
export default function AboutPage() {
  return (
    <div className="page-top page-about">
      <AboutSection level={1} afterHead={<ManifestoSection />} />
    </div>
  )
}
