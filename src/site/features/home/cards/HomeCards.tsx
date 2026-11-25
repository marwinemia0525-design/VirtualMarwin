import { Link } from 'react-router-dom'
import { ArrowUpRight, Calculator } from '@/site/lib/icons'
import { homeCards as c } from '@/site/content/home'
import { caseStudies } from '@/site/content/work'
import { services } from '@/site/content/services'
import { testimonials } from '@/site/content/proof'
import { site } from '@/site/content/site'
import healthcareCanvas from '@/assets/work/healthcare-canvas.webp'
import './cards.css'

const pad = (n: number) => String(n).padStart(2, '0')

/** Cut a quote at the last whole word before `max` characters and close it with an ellipsis. */
function excerpt(text: string, max: number) {
  if (text.length <= max) return text
  const cut = text.slice(0, max + 1)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.]+$/, '')}…`
}

const rhea = testimonials[0]

function Go() {
  return (
    <span className="hc__go" aria-hidden>
      <ArrowUpRight size={18} weight="bold" />
    </span>
  )
}

/**
 * The five doors off Home, a bento: Case studies (wide, with the healthcare n8n canvas) beside
 * Services on top, then About, Testimonials and the ROI calculator. Each whole card is one link.
 */
export function HomeCards() {
  return (
    <section id="explore" className="hc" aria-labelledby="hc-title">
      <h2 id="hc-title" className="sr-only">
        {c.heading}
      </h2>
      <ul className="hc__grid">
        <li className="hc__cell hc__cell--work">
          <Link to={c.work.to} className="hc__card hc__card--work">
            <span className="hc__copy">
              <span className="hc__count" aria-hidden>
                {pad(caseStudies.length)}
              </span>
              <h3 className="hc__title">{c.work.title}</h3>
              <span className="hc__line">{c.work.line}</span>
            </span>
            <span className="hc__media">
              <img src={healthcareCanvas} alt="" width={720} height={450} loading="lazy" decoding="async" />
            </span>
            <Go />
          </Link>
        </li>

        <li className="hc__cell hc__cell--services">
          <Link to={c.services.to} className="hc__card">
            <h3 className="hc__title">{c.services.title}</h3>
            <ol className="hc__services">
              {services.map((s, i) => (
                <li key={s.id}>
                  <span className="hc__num" aria-hidden>
                    {pad(i + 1)}
                  </span>
                  {s.tag}
                </li>
              ))}
            </ol>
            <Go />
          </Link>
        </li>

        <li className="hc__cell">
          <Link to={c.about.to} className="hc__card hc__card--about">
            <img className="hc__avatar" src={site.avatarSmall} alt="" width={224} height={224} loading="lazy" decoding="async" />
            <span className="hc__foot">
              <h3 className="hc__title">{c.about.title}</h3>
              <span className="hc__line">{c.about.line}</span>
            </span>
            <Go />
          </Link>
        </li>

        <li className="hc__cell">
          <Link to={c.testimonials.to} className="hc__card hc__card--quote">
            <h3 className="hc__title">{c.testimonials.title}</h3>
            {rhea ? (
              <span className="hc__quote">
                <span className="hc__quote-text">&ldquo;{excerpt(rhea.content, 92)}&rdquo;</span>
                <span className="hc__who">
                  <b>{rhea.name}</b>
                  <span>{rhea.role}</span>
                </span>
              </span>
            ) : null}
            <Go />
          </Link>
        </li>

        <li className="hc__cell">
          <Link to={c.roi.to} className="hc__card hc__card--roi">
            <span className="hc__icon" aria-hidden>
              <Calculator size={26} />
            </span>
            <span className="hc__foot">
              <h3 className="hc__title">{c.roi.title}</h3>
              <span className="hc__line">{c.roi.line}</span>
            </span>
            <Go />
          </Link>
        </li>
      </ul>
    </section>
  )
}
