import { PageHeader } from '@/site/components/page/PageHeader'
import { contactSection as c } from '@/site/content/contact'
import { links, site } from '@/site/content/site'
import { ContactForm } from './ContactForm'
import './contact.css'
import './contact-extra.css'

/** Contact: the direct details on a plate beside the form panel. */
export function ContactSection() {
  return (
    <section id="contact" className="pg pg--section" aria-labelledby="contact-title">
      <PageHeader level={2} id="contact-title" eyebrow={c.eyebrow} titleThin={c.titleThin} titleBold={c.titleBold} lede={c.lede} />
      <div className="ct-sheet">
        <div className="ct-plate">
          <p className="pg-mono">{c.directTitle}</p>
          <p className="ct-avail">{c.availability}</p>
          <ul className="ct-lines">
            <li>
              <span className="pg-mono">Email</span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <span className="pg-mono">Phone</span>
              <a href={site.phoneHref}>{site.phone}</a>
            </li>
            <li>
              <span className="pg-mono">Location</span>
              <span>{site.location}</span>
            </li>
          </ul>
          <div className="ct-plate__actions">
            <a className="pg-btn" href={links.upwork} target="_blank" rel="noopener noreferrer">
              Hire Me on Upwork
            </a>
            <a className="pg-btn" href={links.calendly} target="_blank" rel="noopener noreferrer">
              Schedule Call
            </a>
            <a className="pg-btn" href={`mailto:${site.email}`}>
              Email Me
            </a>
            <a className="pg-btn" href={links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
        <div className="ct-panel">
          <h3 className="ct-panel__title">{c.cardTitle}</h3>
          <p className="ct-panel__body">{c.cardBody}</p>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
