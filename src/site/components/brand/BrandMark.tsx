/** The M monogram from /logo.svg, drawn in the ink color (one color, no gradient). */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={className} aria-hidden>
      <svg viewBox="0 0 100 100" width="100%" height="100%" focusable="false">
        <path fill="currentColor" d="M12,84 L12,16 L30,16 L50,50 L70,16 L88,16 L88,84 L73,84 L73,37 L50,76 L27,37 L27,84 Z" />
      </svg>
    </span>
  )
}
