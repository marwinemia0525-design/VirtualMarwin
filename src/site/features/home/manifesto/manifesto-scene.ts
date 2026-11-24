import { ScrollTrigger } from '@/site/lib/motion/gsap'
import type { ScrollScene } from '@/site/hooks/use-scroll-scene'

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

/**
 * Lights the statement's words in reading order as the section crosses the screen: from its top at
 * the bottom of the screen to its bottom at the middle. Only words whose state changes are touched.
 * Runs on every device (it is one attribute flip per word); reduced motion shows every word lit.
 */
export const manifestoScene: ScrollScene = (root, { reduce }) => {
  if (reduce) return
  const words = Array.from(root.querySelectorAll<HTMLElement>('[data-ms-word]'))
  let lit = -1
  root.setAttribute('data-live', '')

  const render = (p: number) => {
    const next = Math.round(clamp01((p - 0.12) / 0.62) * words.length)
    if (next === lit) return
    words.forEach((word, i) => {
      const on = i < next
      if (lit < 0 || on !== i < lit) word.toggleAttribute('data-lit', on)
    })
    lit = next
  }

  const trigger = ScrollTrigger.create({
    trigger: root,
    start: 'top bottom',
    end: 'bottom center',
    onUpdate: (self) => render(self.progress),
    onRefresh: (self) => render(self.progress),
  })
  render(trigger.progress)

  return () => {
    trigger.kill()
    root.removeAttribute('data-live')
    words.forEach((word) => word.removeAttribute('data-lit'))
  }
}
