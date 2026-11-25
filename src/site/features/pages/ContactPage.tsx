import { ContactSection } from '@/site/features/contact/ContactSection'
import { FaqSection } from './FaqSection'
import './pages.css'

/** /contact (nav: "FAQs / Contact"): the call, the quiet links and the form, then the FAQ. */
export default function ContactPage() {
  return (
    <>
      <ContactSection level={1} />
      <FaqSection />
    </>
  )
}
