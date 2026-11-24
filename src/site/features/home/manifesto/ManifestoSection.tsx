import { useRef } from 'react'
import { homeManifesto } from '@/site/content/home'
import { useScrollScene } from '@/site/hooks/use-scroll-scene'
import { manifestoScene } from './manifesto-scene'
import './manifesto.css'

type Word = { text: string; key: boolean }

const words: Word[] = homeManifesto.parts.flatMap((part): Word[] =>
  typeof part === 'string' ? part.split(' ').map((text) => ({ text, key: false })) : [{ text: part.key, key: true }],
)

/**
 * The "what sets me apart" statement, set large just before About. As it scrolls through the screen
 * its words light from grey to full ink, one after another (manifesto-scene.ts). The unlit grey still
 * reads (ink-3, AA for large text), and reduced motion or no JS shows every word lit.
 */
export function ManifestoSection() {
  const ref = useRef<HTMLElement>(null)
  useScrollScene(ref, manifestoScene)

  return (
    <section ref={ref} id="manifesto" className="ms" aria-labelledby="ms-title">
      <h2 id="ms-title" className="wk-eyebrow">
        {homeManifesto.eyebrow}
      </h2>
      <p className="ms__text">
        {words.map((word, i) => (
          <span key={i} className={word.key ? 'ms__w ms__w--key' : 'ms__w'} data-ms-word>
            {word.text}{' '}
          </span>
        ))}
      </p>
    </section>
  )
}
