import { useEffect, useRef } from 'react'
import type { HeroStat } from '@/site/content/home'
import { MOTION_CONDITIONS } from '@/site/lib/motion/gsap'

const format = (n: number, s: HeroStat) =>
  `${s.prefix ?? ''}${n.toLocaleString('en-US', { minimumFractionDigits: s.decimals ?? 0, maximumFractionDigits: s.decimals ?? 0 })}${s.suffix ?? ''}`

/**
 * The proof strip under the hero pitch: four verified numbers. They count up once on load
 * (written straight to the DOM, no re-render per frame) and show their final value under reduced
 * motion. Each cell reserves the final value's width (tabular figures), so nothing shifts while counting.
 */
export function HeroStats({ stats }: { stats: HeroStat[] }) {
  const refs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    if (window.matchMedia(MOTION_CONDITIONS.reduce).matches) return
    const els = refs.current
    const start = performance.now() + 250
    const DURATION = 1400
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / DURATION))
      const e = 1 - Math.pow(1 - t, 4)
      stats.forEach((s, i) => {
        const el = els[i]
        if (!el) return
        const v = s.decimals ? s.value * e : Math.round(s.value * e)
        el.textContent = format(v, s)
      })
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      stats.forEach((s, i) => {
        if (els[i]) els[i]!.textContent = format(s.value, s)
      })
    }
  }, [stats])

  return (
    <dl className="hero-stats">
      {stats.map((s, i) => (
        <div key={s.label} className="hero-stats__cell">
          <dt>{s.label}</dt>
          <dd>
            {/* The ghost holds the final width; the live number sits on top of it. */}
            <span className="hero-stats__ghost" aria-hidden>
              {format(s.value, s)}
            </span>
            <span className="sr-only">{format(s.value, s)}</span>
            <span
              className="hero-stats__num"
              aria-hidden
              ref={(el) => {
                refs.current[i] = el
              }}
            >
              {format(s.value, s)}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  )
}
