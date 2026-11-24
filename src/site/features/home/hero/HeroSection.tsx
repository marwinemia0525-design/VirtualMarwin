import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarCheck } from '@/site/lib/icons'
import { homeHero } from '@/site/content/home'
import { links } from '@/site/content/site'
import { useScrollScene } from '@/site/hooks/use-scroll-scene'
import { scrollToSection } from '@/site/lib/motion/smooth-scroll'
import { heroScene } from './hero-scene'
import { HeroStats } from './HeroStats'
import { TraceLog } from './TraceLog'
import './hero.css'

/** One headline line: the whole line on desktop, two stacked halves on phones (hero.css). */
function Line({ kind, halves }: { kind: 'thin' | 'bold'; halves: string[] }) {
  return (
    <span className={`hero__layer hero__layer--${kind}`}>
      <span className={`hero__line hero__line--${kind}`}>
        {halves.map((half, i) => (
          <span key={half} className="hero__half">
            {half}
            {i < halves.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
    </span>
  )
}

/**
 * Hero: the thin / bold headline across the column, then the pitch on the left (sub-line, the one
 * call to action, the verified numbers) and the live execution log on the right. On scroll the headline
 * parts and sinks while the next section rises (hero-scene.ts on desktop, a CSS scroll timeline on phones).
 */
export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  useScrollScene(ref, heroScene)
  const h = homeHero

  return (
    <section ref={ref} id="top" className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero__title">
        <Line kind="thin" halves={h.phoneLines.thin} />{' '}
        <Line kind="bold" halves={h.phoneLines.bold} />
      </h1>

      <div className="hero__foot">
        <div className="hero__pitch">
          <p className="hero__sub">{h.subhead}</p>
          <div className="hero__actions">
            <a className="btn-solid hero__cta" href={links.calendly} target="_blank" rel="noopener noreferrer">
              <CalendarCheck size={18} weight="regular" aria-hidden />
              {h.cta.label}
              <span className="sr-only">({h.cta.note})</span>
            </a>
            <Link
              to={h.secondary.to}
              className="hero__more"
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return
                event.preventDefault()
                scrollToSection(h.secondary.section)
              }}
            >
              {h.secondary.label}
              <ArrowRight size={15} weight="bold" aria-hidden />
            </Link>
          </div>
          <HeroStats stats={h.stats} />
        </div>
        <TraceLog />
      </div>
    </section>
  )
}
