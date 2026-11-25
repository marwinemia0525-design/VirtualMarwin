import { useId } from 'react'

/** The M monogram from /logo.svg, in the brand cyan to indigo gradient. */
export function BrandMark({ className }: { className?: string }) {
  const id = useId()
  return (
    <span className={className} aria-hidden>
      <svg viewBox="0 0 100 100" width="100%" height="100%" focusable="false">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
        <path fill={`url(#${id})`} d="M12,84 L12,16 L30,16 L50,50 L70,16 L88,16 L88,84 L73,84 L73,37 L50,76 L27,37 L27,84 Z" />
      </svg>
    </span>
  )
}
