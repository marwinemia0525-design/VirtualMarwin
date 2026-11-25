import type { FocusEvent, MouseEvent, PointerEvent } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight } from '@/site/lib/icons'
import { NAV_GROUPS, navEntries, pageForPath, type NavEntry } from '@/site/app/routes'
import { scrollToSection } from '@/site/lib/motion/smooth-scroll'
import { useNavIndicator } from './use-nav-indicator'
import type { HoverTarget } from './types'

type Props = {
  collapsed: boolean
  /** Called after any item is chosen (the drawer closes itself with this). */
  onNavigate?: () => void
  /** Reports the hovered item so the collapsed rail can show its label as a tooltip. */
  onHoverChange?: (target: HoverTarget | null) => void
}

export function SidebarNav({ collapsed, onNavigate, onHoverChange }: Props) {
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  // The active entry follows the route: /case-studies/* still lights "Case studies".
  const activeId = pageForPath(pathname)?.id ?? null

  // On Home, the Home entry glides back to the top instead of re-navigating.
  const glide = (event: MouseEvent, section: string) => {
    if (!onHome) return
    event.preventDefault()
    scrollToSection(section)
  }
  const { listRef, indicatorRef, hoverId, setHoverId } = useNavIndicator()

  const hover = (id: string, label: string, element: HTMLElement) => {
    setHoverId(id)
    onHoverChange?.({ label, element })
  }

  const clearHover = () => {
    setHoverId(null)
    onHoverChange?.(null)
  }

  const onListPointerLeave = () => clearHover()

  // Keyboard focus leaving the list entirely clears the highlight, same as the pointer leaving.
  const onListBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) clearHover()
  }

  const itemState = (id: string) => ({
    'data-nav-id': id,
    'data-active': id === activeId,
    'data-highlighted': id === hoverId,
  })

  const renderEntry = (entry: NavEntry) => {
    const Icon = entry.icon
    const lit = entry.id === hoverId || entry.id === activeId
    const handlers = {
      onPointerEnter: (e: PointerEvent<HTMLElement>) => hover(entry.id, entry.label, e.currentTarget),
      onFocus: (e: FocusEvent<HTMLElement>) => hover(entry.id, entry.label, e.currentTarget),
      onClick: onNavigate,
    }
    const icon = (
      <span className="sb-item__icon">
        <Icon size={20} weight={lit ? 'fill' : 'regular'} aria-hidden />
        {entry.kind === 'page' && entry.badge ? <span className="sb-dot" aria-hidden /> : null}
      </span>
    )

    if (entry.kind === 'external') {
      return (
        <a
          key={entry.id}
          href={entry.href}
          target="_blank"
          rel="noopener noreferrer"
          className={entry.id === 'call' ? 'sb-item sb-item--cta' : 'sb-item'}
          {...itemState(entry.id)}
          {...handlers}
        >
          {icon}
          <span className="sb-item__label sb-fade">{entry.label}</span>
          <ArrowUpRight className="sb-item__ext sb-fade" size={14} aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )
    }

    const body = (
      <>
        {icon}
        <span className="sb-item__label sb-fade">{entry.label}</span>
        {entry.badge ? (
          <span className="sb-badge sb-fade" aria-label={`${entry.badge} builds`}>
            {entry.badge}
          </span>
        ) : null}
      </>
    )

    return (
      <NavLink
        key={entry.id}
        to={entry.path}
        end={entry.path === '/'}
        className="sb-item"
        {...itemState(entry.id)}
        {...handlers}
        onClick={(event) => {
          if (entry.path === '/') glide(event, 'top')
          onNavigate?.()
        }}
      >
        {body}
      </NavLink>
    )
  }

  return (
    <div ref={listRef} className="sb-list" onPointerLeave={onListPointerLeave} onBlur={onListBlur}>
      <span ref={indicatorRef} className="sb-indicator" aria-hidden />

      {NAV_GROUPS.map((group) => (
        <div key={group.id} className="sb-group" role="group" aria-labelledby={`sb-group-${group.id}`}>
          <div className="sb-group__label" aria-hidden={collapsed || undefined}>
            <span id={`sb-group-${group.id}`} className="sb-fade">
              {group.label}
            </span>
          </div>

          {navEntries(group.id).map(renderEntry)}

        </div>
      ))}
    </div>
  )
}
