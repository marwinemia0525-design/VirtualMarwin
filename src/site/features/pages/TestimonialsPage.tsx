import { ProofSection } from '@/site/features/proof/ProofSection'
import { CallStrip } from './CallStrip'
import './pages.css'

/** /testimonials: the three testimonials, word for word, Rhea's as the pull quote. */
export default function TestimonialsPage() {
  return (
    <>
      <ProofSection level={1} />
      <CallStrip />
    </>
  )
}
