/**
 * Scroll helper that replaces GSAP + ScrollTrigger from the template, so the site needs no new package.
 * It offers the one thing the scenes use: a trigger that turns the scroll position into a 0..1 progress
 * between a start and an end on an element, with a refresh when the layout changes.
 * Phones get no scrubbed JS and no smooth scrolling: their scroll-linked motion is CSS scroll-driven animation.
 */
export const MOTION_CONDITIONS = {
  smooth: '(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
} as const

export type MotionConditions = { [K in keyof typeof MOTION_CONDITIONS]: boolean }

type Self = { progress: number }
type Config = {
  trigger: Element
  /** "<element edge> <viewport edge>", e.g. 'top top' or 'bottom bottom'. */
  start: string
  end: string
  onUpdate?: (self: Self) => void
  onRefresh?: (self: Self) => void
}
type Instance = Config & { startY: number; endY: number; progress: number; kill: () => void }

const instances = new Set<Instance>()
let frame = 0
let listening = false

const edge = (word: string | undefined, size: number) => (word === 'bottom' ? size : word === 'center' ? size / 2 : 0)

function measure(instance: Instance) {
  const rect = instance.trigger.getBoundingClientRect()
  const top = rect.top + window.scrollY
  const vh = window.innerHeight
  const [startEl, startVp] = instance.start.split(' ')
  const [endEl, endVp] = instance.end.split(' ')
  instance.startY = top + edge(startEl, rect.height) - edge(startVp, vh)
  instance.endY = top + edge(endEl, rect.height) - edge(endVp, vh)
}

function progressOf(instance: Instance) {
  const span = instance.endY - instance.startY
  if (span <= 0) return window.scrollY >= instance.startY ? 1 : 0
  return Math.min(1, Math.max(0, (window.scrollY - instance.startY) / span))
}

function tick() {
  frame = 0
  instances.forEach((instance) => {
    const next = progressOf(instance)
    if (next !== instance.progress) {
      instance.progress = next
      instance.onUpdate?.(instance)
    }
  })
}

const schedule = () => {
  if (!frame) frame = requestAnimationFrame(tick)
}

function refreshAll() {
  instances.forEach((instance) => {
    measure(instance)
    instance.progress = progressOf(instance)
    instance.onRefresh?.(instance)
  })
}

let resizeTimer = 0
function listen() {
  if (listening) return
  listening = true
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(refreshAll, 120)
  })
  // The page grows as fonts and images land: re-measure when the document height changes.
  if ('ResizeObserver' in window) {
    let last = document.documentElement.scrollHeight
    new ResizeObserver(() => {
      const next = document.documentElement.scrollHeight
      if (next !== last) {
        last = next
        window.clearTimeout(resizeTimer)
        resizeTimer = window.setTimeout(refreshAll, 120)
      }
    }).observe(document.body)
  }
}

export const ScrollTrigger = {
  create(config: Config): Instance {
    listen()
    const instance: Instance = {
      ...config,
      startY: 0,
      endY: 0,
      progress: 0,
      kill: () => instances.delete(instance),
    }
    measure(instance)
    instance.progress = progressOf(instance)
    instances.add(instance)
    return instance
  },
  refresh: refreshAll,
  update: schedule,
}
