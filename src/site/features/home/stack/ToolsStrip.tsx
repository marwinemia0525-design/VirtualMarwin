import { homeTools as t } from '@/site/content/home'
import './stack.css'

/** "Tools I work with": the stack as plain monochrome wordmark chips, right under the hero. */
export function ToolsStrip() {
  return (
    <section id="stack" className="hs" aria-labelledby="hs-title">
      <div className="hs__inner">
      <div className="hs__head">
        <p className="hs__eyebrow">{t.eyebrow}</p>
        <h2 id="hs-title" className="hs__title">
          {t.title}
        </h2>
      </div>
      <ul className="hs__list">
        {t.items.map((name) => (
          <li key={name} className="hs__chip">
            {name}
          </li>
        ))}
      </ul>
      </div>
    </section>
  )
}
