import { links, site } from '@/site/content/site'
import './site-footer.css'

/** One quiet line under every page: the owner, the brand and the two places to reach him. */
export function SiteFooter() {
  return (
    <footer className="site-foot">
      <p>
        {site.name} · {site.brand}
      </p>
      <nav aria-label="Contact links">
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={`mailto:${site.email}`}>Email</a>
      </nav>
    </footer>
  )
}
