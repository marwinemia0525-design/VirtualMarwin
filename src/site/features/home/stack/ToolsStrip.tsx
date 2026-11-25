import ghlLogo from '@/assets/ghl-logo.webp'
import { Phone } from '@/site/lib/icons'
import { homeTools as t } from '@/site/content/home'
import './stack.css'

type Tool = (typeof t.items)[number]

function Logo({ tool }: { tool: Tool }) {
  if (tool.icon === 'vapi') return <Phone size={22} weight="bold" className="hs__vapi" aria-hidden />
  const src = tool.icon === 'ghl' ? ghlLogo : `/icons/${tool.icon}.svg`
  return <img src={src} alt="" width={22} height={22} loading="lazy" decoding="async" />
}

/** One run of the logo row. The second copy is decorative so the loop looks endless. */
function Row({ items, hidden }: { items: readonly Tool[]; hidden?: boolean }) {
  return (
    <ul className="hs__run" aria-hidden={hidden || undefined}>
      {items.map((tool) => (
        <li key={tool.name} className="hs__item">
          <Logo tool={tool} />
          <span>{tool.name}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * "Tools I work with": two rows of logos drifting right to left at different speeds.
 * Hover or keyboard focus pauses them; under reduced motion they sit still and wrap.
 */
export function ToolsStrip() {
  const half = Math.ceil(t.items.length / 2)
  const rows = [t.items.slice(0, half), t.items.slice(half)]
  return (
    <section id="stack" className="hs" aria-labelledby="hs-title">
      <div className="hs__head">
        <p className="hs__eyebrow">{t.eyebrow}</p>
        <h2 id="hs-title" className="hs__title">
          {t.title}
        </h2>
      </div>
      <div className="hs__marquee" tabIndex={0} aria-label="Tools I work with">
        {rows.map((row, i) => (
          <div key={i} className="hs__track" data-row={i}>
            <Row items={row} />
            <Row items={row} hidden />
          </div>
        ))}
      </div>
    </section>
  )
}
