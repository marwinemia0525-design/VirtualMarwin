import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@/site/lib/icons'
import { caseStudies, type CaseStudyCard } from '@/site/content/work'
import healthcareCanvas from '@/assets/work/healthcare-canvas.webp'
import healthcareSlack from '@/assets/work/healthcare-slack.webp'
import ecommerceCanvas from '@/assets/work/ecommerce-canvas.webp'
import invoiceCanvas from '@/assets/work/invoice-canvas.webp'
import { WorkArtifact } from './WorkArtifact'
import './work.css'
import './cases.css'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'client', label: 'For business owners' },
  { id: 'recruiter', label: 'For hiring teams' },
] as const

type FilterId = (typeof FILTERS)[number]['id']

const FEATURED = '/case-studies/healthcare-front-desk'

/** Real screenshots from each build, cropped 16:10 into src/assets/work (alt text names what they show). */
const SHOTS: Record<string, { src: string; alt: string }> = {
  '/case-studies/ecommerce-reconciliation': { src: ecommerceCanvas, alt: 'The n8n reconciliation workflow: Shopify, Stripe and QuickBooks sources merged into one reconcile step' },
  '/case-studies/invoice-reconciliation': { src: invoiceCanvas, alt: 'The n8n invoice reconciliation workflow, from loaded invoices and payments to the audit log' },
}

const pad = (n: number) => String(n).padStart(2, '0')

function Visual({ card }: { card: CaseStudyCard }) {
  const shot = SHOTS[card.to]
  if (shot)
    return (
      <span className="cs__media">
        <img src={shot.src} alt={shot.alt} width={720} height={450} loading="lazy" decoding="async" />
      </span>
    )
  return (
    <span className="cs__media cs__media--art" aria-hidden>
      <WorkArtifact card={card} />
    </span>
  )
}

function CardBody({ card, index }: { card: CaseStudyCard; index: number }) {
  return (
    <>
      <span className="cs__top">
        <span className="cs__idx">{pad(index)}</span>
        <span className="cs__tags">
          {card.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </span>
      </span>
      <span className="cs__title">{card.title}</span>
      <span className="cs__text">{card.text}</span>
      <ol className="cs__steps">
        {card.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
    </>
  )
}

/**
 * The seven case studies. The healthcare front desk leads as a wide card with its real n8n canvas and
 * Slack alerts; the rest follow in a grid (a swipe row on phones). Title, text, steps and tags are the
 * site's existing copy, word for word.
 */
type WorkSectionProps = {
  /** On the Case studies page the page head carries the title: the section keeps only its filters and labels itself by that head. */
  labelledBy?: string
}

export function WorkSection({ labelledBy }: WorkSectionProps = {}) {
  const [filter, setFilter] = useState<FilterId>('all')
  const shown = caseStudies.filter((c) => filter === 'all' || c.audience.split(' ').includes(filter))
  const featured = shown.find((c) => c.to === FEATURED)
  const rest = shown.filter((c) => c !== featured)

  return (
    <section id="work" className={labelledBy ? 'wk cs cs--page' : 'wk cs'} aria-labelledby={labelledBy ?? 'work-title'}>
      <header className="cs__head">
        {labelledBy ? null : (
          <>
            <p className="wk-eyebrow">Systems</p>
            <h2 id="work-title" className="wk-title">
              <span>Case studies,</span> <span className="wk-title__bold">built and verified.</span>
            </h2>
          </>
        )}
        <div className="cs__filters" role="group" aria-label="Filter case studies">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" className="cs__filter" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
          <span className="wk-count" aria-live="polite">
            {pad(shown.length)} / {pad(caseStudies.length)}
          </span>
        </div>
      </header>

      {featured ? (
        <Link to={featured.to} className="cs__card cs__feature">
          <span className="cs__feature-media">
            <img className="cs__shot" src={healthcareCanvas} alt="The n8n Appointment Booked Handler workflow for the healthcare front desk" width={720} height={450} loading="lazy" decoding="async" />
            <img className="cs__inset" src={healthcareSlack} alt="High-urgency alerts posted to the clinic's Slack channel" width={720} height={450} loading="lazy" decoding="async" />
          </span>
          <span className="cs__feature-copy">
            <CardBody card={featured} index={1} />
            <span className="cs__read">
              Read the case study
              <ArrowUpRight size={16} weight="bold" aria-hidden />
            </span>
          </span>
        </Link>
      ) : null}

      <ul className="cs__grid" aria-label="More case studies">
        {rest.map((c, i) => (
          <li key={c.to} className="cs__cell">
            <Link to={c.to} className="cs__card">
              <Visual card={c} />
              <CardBody card={c} index={i + (featured ? 2 : 1)} />
              <span className="cs__go" aria-hidden>
                <ArrowUpRight size={18} weight="bold" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
