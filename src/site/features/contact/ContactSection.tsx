import { useState } from 'react'
import { PageHeader } from '@/site/components/page/PageHeader'
import { CalendarCheck, CaretDown } from '@/site/lib/icons'
import { contactSection as c } from '@/site/content/contact'
import { links, site } from '@/site/content/site'
import { ContactForm } from './ContactForm'
import './contact.css'
import './contact-extra.css'

/**
 * Contact: the call first (one large button and the reply-time line), the other ways to reach me as
 * one quiet row, then the form. On phones the form waits behind "Prefer to write?" so the call
 * stays the obvious next step.
 */
export function ContactSection({ level = 2 }: { level?: 2 | 1 } = {}) {
  const Sub = level === 1 ? 'h2' : 'h3'
  const [open, setOpen] = useState(false)
  return (
    <section id="contact" className={level === 1 ? 'pg' : 'pg pg--section'} aria-labelledby="contact-title">
      <PageHeader level={level} id="contact-title" eyebrow={c.eyebrow} titleThin={c.titleThin} titleBold={c.titleBold} lede={c.lede} />
      <div className="ct-sheet">
        <div className="ct-call">
          <a className="btn-solid ct-call__btn" href={links.calendly} target="_blank" rel="noopener noreferrer">
            <CalendarCheck size={20} aria-hidden />
            Book a free 30 min call
            <span className="sr-only">(opens Calendly in a new tab)</span>
          </a>
          <p className="ct-avail">{c.availability}</p>
          <p className="ct-or">{c.directTitle}</p>
          <ul className="ct-quiet">
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={links.upwork} target="_blank" rel="noopener noreferrer">
                Upwork<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={site.phoneHref}>{site.phone}</a>
            </li>
          </ul>
          <p className="ct-where">{site.location}</p>
        </div>
        <div className="ct-panel" data-open={open || undefined}>
          <button type="button" className="ct-disclose" aria-expanded={open} aria-controls="ct-write" onClick={() => setOpen((v) => !v)}>
            Prefer to write? Send a message
            <CaretDown size={18} aria-hidden />
          </button>
          <div id="ct-write" className="ct-write">
            <Sub className="ct-panel__title">{c.cardTitle}</Sub>
            <p className="ct-panel__body">{c.cardBody}</p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
