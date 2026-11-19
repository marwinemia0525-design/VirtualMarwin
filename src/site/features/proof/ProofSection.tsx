import { PageHeader } from '@/site/components/page/PageHeader'
import { proofSection, testimonials } from '@/site/content/proof'
import './proof.css'
import './proof-cards.css'

/** Three testimonials, word for word from the site. */
export function ProofSection() {
  return (
    <section id="proof" className="pg pg--section" aria-labelledby="proof-title">
      <PageHeader level={2} id="proof-title" {...proofSection} />
      <ul className="pq">
        {testimonials.map((t) => (
          <li key={t.name}>
            <figure className="pq__item">
            <blockquote className="pq__quote">
              <p>{t.content}</p>
            </blockquote>
            <figcaption className="pq__who">
              <b>{t.name}</b>
              <span className="pg-mono">{t.role}</span>
              {t.badge ? <span className="pq__badge">{t.badge}</span> : null}
            </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
