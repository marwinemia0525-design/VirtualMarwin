import { CaretDown } from '@/site/lib/icons'
import { contactFaq } from '@/site/content/contact'
import './pages.css'

/** The FAQ: native <details> rows, so they open with the keyboard and work without JavaScript. */
export function FaqSection() {
  return (
    <section id="faq" className="faq" aria-labelledby="faq-title">
      <div className="faq__inner">
        <h2 id="faq-title" className="faq__title">
          {contactFaq.title}
        </h2>
        <div className="faq__list">
          {contactFaq.items.map((item) => (
            <details key={item.q} className="faq__item">
              <summary className="faq__q">
                <span>{item.q}</span>
                <CaretDown className="faq__caret" size={18} aria-hidden />
              </summary>
              <p className="faq__a">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
