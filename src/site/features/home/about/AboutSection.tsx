import { useState, type ReactNode } from 'react'
import { ArrowUpRight, CaretDown } from '@/site/lib/icons'
import { aboutSection, roles } from '@/site/content/about'
import { credentials, credentialsSection } from '@/site/content/credentials'
import './about.css'

/**
 * About: the portrait stands on a hairline floor with the story set over its space,
 * then the two roles below the floor. Copy is the site's existing bio, word for word.
 */
type AboutSectionProps = {
  /** 1 on the About page (its one H1); headings under it move up one level. */
  level?: 2 | 1
  /** Rendered right after the head (the About page puts the manifesto here). */
  afterHead?: ReactNode
}

export function AboutSection({ level = 2, afterHead }: AboutSectionProps = {}) {
  const Title = level === 1 ? 'h1' : 'h2'
  const Sub = level === 1 ? 'h2' : 'h3'
  const s = aboutSection
  const [allCreds, setAllCreds] = useState(false)
  return (
    <section id="about" className="ab" aria-labelledby="ab-title">
      <header>
        <p className="wk-eyebrow">{s.eyebrow}</p>
        <Title id="ab-title" className="wk-title">
          <span>{s.titleThin}</span> <span className="wk-title__bold">{s.titleBold}</span>
        </Title>
        <p className="ab__lede">{s.sub}</p>
      </header>
      {afterHead}

      <div className="ab__stage">
        <p className="ab__lead">
          {s.lead} <span>{s.leadQuiet}</span>
        </p>
        <div className="ab__pic">
          <img src={s.picture.src} alt={s.picture.alt} width={s.picture.width} height={s.picture.height} loading="lazy" decoding="async" />
        </div>
      </div>

      <ul className="ab__roles">
        {roles.map((r) => (
          <li key={r.title} className="ab__role">
            <b>{r.title}</b>
            <span>{r.company}</span>
            <span className="ab__period">{r.period}</span>
            <p className="ab__role-desc">{r.description}</p>
          </li>
        ))}
      </ul>

      <Sub className="ab__cred-head">{credentialsSection.title}</Sub>
      <p className="ab__cred-edu">{credentialsSection.education}</p>
      <ul id="ab-creds" className="ab__creds" data-all={allCreds || undefined}>
        {credentials.map((c, i) => (
          <li key={c.title} className={i >= 4 ? 'ab__cred-more' : undefined}>
            {c.href ? (
              <a className="ab__cred" href={c.href} target="_blank" rel="noopener noreferrer">
                <span className="ab__cred-copy">
                  <b>{c.title}</b>
                  <small>{c.meta}</small>
                </span>
                <ArrowUpRight size={15} weight="bold" aria-hidden />
              </a>
            ) : (
              <span className="ab__cred">
                <span className="ab__cred-copy">
                  <b>{c.title}</b>
                  <small>{c.meta}</small>
                </span>
              </span>
            )}
          </li>
        ))}
      </ul>
      {/* Phones show the first four; the rest wait behind this button. Wide screens show all 16. */}
      <button type="button" className="ab__more" aria-expanded={allCreds} aria-controls="ab-creds" onClick={() => setAllCreds((v) => !v)}>
        {allCreds ? 'Show fewer' : `Show all ${credentials.length}`}
        <CaretDown size={16} aria-hidden />
      </button>
    </section>
  )
}
