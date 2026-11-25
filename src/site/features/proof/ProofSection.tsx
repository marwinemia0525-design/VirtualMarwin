import { PageHeader } from '@/site/components/page/PageHeader'
import { proofSection, testimonials, type Testimonial } from '@/site/content/proof'
import './proof.css'
import './proof-cards.css'

const initials = (name: string) =>
  name
    .split(' ')
    .filter((w) => /^[A-Z]/.test(w))
    .slice(-2)
    .map((w) => w[0])
    .join('')

function Who({ t }: { t: Testimonial }) {
  return (
    <figcaption className="pq__who">
      <span className="pq__avatar" aria-hidden>
        {initials(t.name)}
      </span>
      <span className="pq__id">
        <b>{t.name}</b>
        <span>{t.role}</span>
        {t.badge ? <span className="pq__badge">{t.badge}</span> : null}
      </span>
    </figcaption>
  )
}

/** Three testimonials, word for word: the first as a large pull quote, the other two beside it. */
export function ProofSection({ level = 2 }: { level?: 2 | 1 } = {}) {
  const [lead, ...rest] = testimonials
  return (
    <section id="proof" className={level === 1 ? 'pg' : 'pg pg--section'} aria-labelledby="proof-title">
      <PageHeader level={level} id="proof-title" {...proofSection} />
      <div className="pq">
        {lead ? (
          <figure className="pq__lead">
            <span className="pq__mark" aria-hidden>
              &ldquo;
            </span>
            <blockquote className="pq__quote">
              <p>{lead.content}</p>
            </blockquote>
            <Who t={lead} />
          </figure>
        ) : null}
        <div className="pq__side">
          {rest.map((t) => (
            <figure key={t.name} className="pq__item">
              <blockquote className="pq__quote">
                <p>{t.content}</p>
              </blockquote>
              <Who t={t} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
