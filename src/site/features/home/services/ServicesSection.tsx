import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarCheck } from '@/site/lib/icons'
import { services, servicesSection as s } from '@/site/content/services'
import { links } from '@/site/content/site'
import './services.css'

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Services: five compact cards, outcome first, each with its three-step flow and two ways forward
 * (the case study that shows the work, or a call). A sixth cell catches the unsure visitor. Then the
 * "How we work" strip. A grid, not a scroll pile: it reads at a glance and stays short.
 */
export function ServicesSection({ level = 2 }: { level?: 2 | 1 } = {}) {
  // On its own page the section title is the page's one H1 and every heading under it moves up one level.
  const Title = level === 1 ? 'h1' : 'h2'
  const Sub = level === 1 ? 'h2' : 'h3'
  return (
    <section id="services" className="sv" aria-labelledby="services-title">
      <header className="sv__head">
        <p className="wk-eyebrow">{s.eyebrow}</p>
        <Title id="services-title" className="wk-title">
          <span>{s.titleThin}</span> <span className="wk-title__bold">{s.titleBold}</span>
        </Title>
        <p className="sv__lede">{s.lede}</p>
      </header>

      <ul className="sv__grid">
        {services.map((service, i) => (
          <li key={service.id} className="sv__card">
            <p className="sv__top">
              <span className="sv__index">{pad(i + 1)}</span>
              <span className="sv__tag">{service.tag}</span>
            </p>
            <Sub className="sv__name">{service.title}</Sub>
            <p className="sv__desc">{service.summary}</p>
            <ol className="sv__flow" aria-label="How it runs">
              {service.flow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="sv__tools">{service.tools.map((t) => t.name).join(' · ')}</p>
            <div className="sv__links">
              <Link to={service.work} className="sv__link">
                {s.explore}
                <span className="sr-only">: {service.tag}</span>
                <ArrowRight size={14} weight="bold" aria-hidden />
              </Link>
              <a href={links.calendly} target="_blank" rel="noopener noreferrer" className="sv__link sv__link--quiet">
                {s.book}
                <span className="sr-only"> about {service.tag.toLowerCase()} (opens in a new tab)</span>
                <ArrowUpRight size={14} weight="bold" aria-hidden />
              </a>
            </div>
          </li>
        ))}
        <li className="sv__card sv__card--help">
          <Sub className="sv__name">{s.help.title}</Sub>
          <p className="sv__desc">{s.help.body}</p>
          <a href={links.calendly} target="_blank" rel="noopener noreferrer" className="btn-solid sv__cta">
            <CalendarCheck size={18} aria-hidden />
            {s.help.cta}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      </ul>

      <div className="sv__how">
        <Sub className="sv__how-title">{s.howTitle}</Sub>
        <ol className="sv__how-steps">
          {s.how.map((step, i) => (
            <li key={step}>
              <span className="sv__how-num">{pad(i + 1)}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
