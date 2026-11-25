import { CalendarCheck } from '@/site/lib/icons'
import { servicesSection } from '@/site/content/services'
import { links } from '@/site/content/site'
import './pages.css'

/** The closing call at the end of a page. Reuses the Services "Not sure where to start?" copy, word for word. */
export function CallStrip() {
  const h = servicesSection.help
  return (
    <section className="call-strip" aria-labelledby="call-strip-title">
      <div className="call-strip__inner">
        <div className="call-strip__copy">
          <h2 id="call-strip-title" className="call-strip__title">
            {h.title}
          </h2>
          <p className="call-strip__body">{h.body}</p>
        </div>
        <a className="btn-solid call-strip__btn" href={links.calendly} target="_blank" rel="noopener noreferrer">
          <CalendarCheck size={18} aria-hidden />
          {h.cta}
          <span className="sr-only">(opens Calendly in a new tab)</span>
        </a>
      </div>
    </section>
  )
}
