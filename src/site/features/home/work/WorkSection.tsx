import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@/site/lib/icons'
import OpsDiagram from '@/site/components/OpsDiagram'
import { caseStudies } from '@/site/content/work'
import './work.css'
import './cases.css'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'client', label: 'Client' },
  { id: 'recruiter', label: 'Recruiter' },
] as const

type FilterId = (typeof FILTERS)[number]['id']

/** The seven case studies as cards. Title, text, steps and tags are the site's existing copy. */
export function WorkSection() {
  const [filter, setFilter] = useState<FilterId>('all')
  const shown = caseStudies.filter((c) => filter === 'all' || c.audience.split(' ').includes(filter))

  return (
    <section id="work" className="wk cs" aria-labelledby="work-title">
      <header className="cs__head">
        <p className="wk-eyebrow">Systems</p>
        <h2 id="work-title" className="wk-title">
          <span>Case studies,</span> <span className="wk-title__bold">built and verified.</span>
        </h2>
        <div className="cs__filters" role="group" aria-label="Filter case studies">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" className="cs__filter" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
          <span className="wk-count" aria-live="polite">
            {String(shown.length).padStart(2, '0')} / {String(caseStudies.length).padStart(2, '0')}
          </span>
        </div>
      </header>

      <ul className="cs__grid">
        {shown.map((c, i) => (
          <li key={c.to} className="cs__cell">
            <Link to={c.to} className="cs__card">
              <span className="cs__top">
                <span className="cs__idx">{String(i + 1).padStart(2, '0')}</span>
                <span className="cs__tags">
                  {c.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </span>
              </span>
              <span className="cs__diagram" aria-hidden>
                <OpsDiagram kind={c.diagram} />
              </span>
              <span className="cs__title">{c.title}</span>
              <span className="cs__text">{c.text}</span>
              <ol className="cs__steps">
                {c.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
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
