import { useEffect, type RefObject } from 'react'
import { MOTION_CONDITIONS, type MotionConditions } from '@/site/lib/motion/gsap'

/**
 * A scroll scene: a plain function that wires one section to the scroll (see lib/motion/gsap.ts).
 * It receives the section and the motion conditions at mount. Return a function for cleanup.
 * The scene is built again when a condition flips (a resize across the desktop breakpoint, reduced motion).
 */
export type ScrollScene = (root: HTMLElement, conditions: MotionConditions) => void | (() => void)

const read = (): MotionConditions => ({
  smooth: window.matchMedia(MOTION_CONDITIONS.smooth).matches,
  reduce: window.matchMedia(MOTION_CONDITIONS.reduce).matches,
})

/** Mounts a scene on a section. Pass a module-level function so it stays stable between renders. */
export function useScrollScene(ref: RefObject<HTMLElement | null>, scene: ScrollScene) {
  useEffect(() => {
    const root = ref.current
    if (!root) return
    let cleanup: void | (() => void)
    const build = () => {
      if (typeof cleanup === 'function') cleanup()
      cleanup = scene(root, read())
    }
    build()
    const queries = [window.matchMedia(MOTION_CONDITIONS.smooth), window.matchMedia(MOTION_CONDITIONS.reduce)]
    queries.forEach((q) => q.addEventListener('change', build))
    return () => {
      queries.forEach((q) => q.removeEventListener('change', build))
      if (typeof cleanup === 'function') cleanup()
    }
  }, [ref, scene])
}
