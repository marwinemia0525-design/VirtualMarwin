import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@/site/lib/icons'
import { homeHero } from '@/site/content/home'
import { MOTION_CONDITIONS } from '@/site/lib/motion/gsap'

const t = homeHero.trace
const LINES = t.lines
const CHAR_MS = 22
const LINE_PAUSE = 420
const HOLD = 4200

/** Characters typed so far across the log, for each step of the loop. */
type Cursor = { line: number; chars: number }

/**
 * The hero's signature: one real submission through the healthcare front desk, typed out line by
 * line from its execution log, then held and softly restarted. Every line is laid out from the start
 * (an invisible ghost of the full text) and the typing draws over it, so the panel never changes size.
 * It only runs while on screen and the tab is visible. Reduced motion: the finished log, still.
 * Screen readers get the full log as a plain list.
 */
export function TraceLog() {
  const ref = useRef<HTMLAnchorElement>(null)
  const [cur, setCur] = useState<Cursor>(() =>
    typeof window !== 'undefined' && window.matchMedia(MOTION_CONDITIONS.reduce).matches ? { line: LINES.length, chars: 0 } : { line: 0, chars: 0 },
  )
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia(MOTION_CONDITIONS.reduce).matches) return
    let timer = 0
    let visible = false
    let pos: Cursor = { line: 0, chars: 0 }

    const step = () => {
      if (!visible || document.hidden) return
      const text = LINES[pos.line]?.join('  ') ?? ''
      if (pos.line >= LINES.length) {
        // Hold the finished log, fade, then start again.
        setFading(true)
        timer = window.setTimeout(() => {
          pos = { line: 0, chars: 0 }
          setCur(pos)
          setFading(false)
          timer = window.setTimeout(step, 500)
        }, 700)
        return
      }
      if (pos.chars < text.length) {
        pos = { line: pos.line, chars: pos.chars + 1 }
        setCur(pos)
        timer = window.setTimeout(step, CHAR_MS)
      } else {
        pos = { line: pos.line + 1, chars: 0 }
        setCur(pos)
        timer = window.setTimeout(step, pos.line >= LINES.length ? HOLD : LINE_PAUSE)
      }
    }
    const resume = () => {
      window.clearTimeout(timer)
      if (visible && !document.hidden) timer = window.setTimeout(step, 300)
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting
      resume()
    })
    io.observe(el)
    document.addEventListener('visibilitychange', resume)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', resume)
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <Link ref={ref} to={t.to} className="trace" data-fading={fading || undefined}>
      <span className="trace__head">
        <span className="trace__live">
          <i aria-hidden />
          {t.live}
        </span>
        <span className="trace__title">{t.title}</span>
        <span className="trace__src">{t.source}</span>
      </span>
      <ul className="sr-only">
        {LINES.map(([time, text]) => (
          <li key={time}>
            {time} {text}
          </li>
        ))}
      </ul>
      <ol className="trace__lines" aria-hidden>
        {LINES.map(([time, text], i) => {
          const full = `${time}  ${text}`
          const shown = i < cur.line ? full : i === cur.line ? full.slice(0, cur.chars) : ''
          const typing = i === cur.line && cur.line < LINES.length
          return (
            <li key={time} data-done={i < cur.line || undefined}>
              <span className="trace__ghost">{full}</span>
              <span className="trace__typed">
                <b>{shown.slice(0, time.length)}</b>
                {shown.slice(time.length)}
                {/* A fresh caret per character: a new node is not a layout shift, a moving one is (CLS). */}
                {typing ? <span key={cur.chars} className="trace__caret" /> : null}
              </span>
            </li>
          )
        })}
      </ol>
      <span className="trace__foot">
        <span className="trace__cap">{t.caption}</span>
        <span className="trace__go">
          {t.link}
          <ArrowUpRight size={14} weight="bold" aria-hidden />
        </span>
      </span>
    </Link>
  )
}
