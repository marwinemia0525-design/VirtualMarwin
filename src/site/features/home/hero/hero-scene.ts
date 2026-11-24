import { ScrollTrigger } from '@/site/lib/motion/gsap'
import type { ScrollScene } from '@/site/hooks/use-scroll-scene'

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const ramp = (p: number, from: number, to: number) => clamp01((p - from) / (to - from))

/**
 * Desktop hero exit, scrubbed 1:1 by the scroll: the pitch and the log leave first, then the two
 * headline lines part sideways and sink back, so the next section rises into a clear column.
 * Phones scroll natively with no exit motion (the hero is taller than their screen).
 */
export const heroScene: ScrollScene = (root, { smooth }) => {
  if (!smooth) return
  const foot = root.querySelector<HTMLElement>('.hero__foot')
  const title = root.querySelector<HTMLElement>('.hero__title')
  const thin = root.querySelector<HTMLElement>('.hero__layer--thin')
  const bold = root.querySelector<HTMLElement>('.hero__layer--bold')

  const render = (p: number) => {
    const f = ramp(p, 0.12, 0.55)
    if (foot) {
      foot.style.transform = `translate3d(0, ${-60 * f}px, 0)`
      foot.style.opacity = String(1 - f)
      foot.style.visibility = f >= 1 ? 'hidden' : 'visible'
    }
    if (title) {
      title.style.transform = `translate3d(0, ${18 * p}vh, 0) scale(${1 - 0.06 * p})`
      title.style.opacity = String(1 - ramp(p, 0.3, 0.85))
    }
    if (thin) thin.style.transform = `translate3d(${-7 * p}%, 0, 0)`
    if (bold) bold.style.transform = `translate3d(${5 * p}%, 0, 0)`
  }

  const trigger = ScrollTrigger.create({
    trigger: root,
    start: 'top top',
    end: 'bottom top',
    onUpdate: (self) => render(self.progress),
    onRefresh: (self) => render(self.progress),
  })
  render(trigger.progress)

  return () => {
    trigger.kill()
    ;[foot, title, thin, bold].forEach((el) => {
      if (!el) return
      el.style.removeProperty('transform')
      el.style.removeProperty('opacity')
      el.style.removeProperty('visibility')
    })
  }
}
