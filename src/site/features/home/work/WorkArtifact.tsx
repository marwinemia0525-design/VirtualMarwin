import type { CaseStudyCard } from '@/site/content/work'

/*
 * Code-drawn visuals for the case study cards that have no screenshots. Every word in them comes from
 * that card's own steps, so nothing here claims more than the card does. Decorative: the card already
 * reads the same text, so each artifact is aria-hidden.
 */

const BARS = [3, 6, 10, 7, 12, 16, 9, 14, 18, 11, 7, 13, 17, 10, 6, 9, 14, 8, 5, 11, 15, 9, 6, 4, 8, 12, 7, 4]

/** A call in progress: the waveform, then the card's steps as a call log. */
function Call({ steps }: { steps: string[] }) {
  const [first, ...rest] = steps
  return (
    <span className="wa-art wa-art--call">
      <span className="wa-call__head">
        <i className="wa-dot" />
        {first}
      </span>
      <span className="wa-wave">
        {BARS.map((h, i) => (
          <i key={i} style={{ height: `${h * 2.6}px` }} />
        ))}
      </span>
      <span className="wa-list">
        {rest.map((s) => (
          <span key={s}>
            <b>✓</b> {s}
          </span>
        ))}
      </span>
    </span>
  )
}

/** An edit timeline: one track per step, each clip later than the last, the final file lit. */
function Timeline({ steps }: { steps: string[] }) {
  const spans = [
    [0, 34],
    [22, 60],
    [48, 84],
    [76, 100],
  ]
  return (
    <span className="wa-art wa-art--timeline">
      <span className="wa-ruler">
        {Array.from({ length: 13 }, (_, i) => (
          <i key={i} />
        ))}
      </span>
      {steps.map((s, i) => (
        <span key={s} className="wa-track" data-last={i === steps.length - 1 || undefined}>
          <span className="wa-track__label">{s}</span>
          <span className="wa-track__lane">
            <span className="wa-clip" style={{ left: `${spans[i]![0]}%`, width: `${spans[i]![1] - spans[i]![0]}%` }} />
          </span>
        </span>
      ))}
      <span className="wa-playhead" />
    </span>
  )
}

/** An approval chat: the draft arrives, a person approves, then it publishes. */
function Approve({ steps }: { steps: string[] }) {
  const [file, draft, human, live] = steps
  return (
    <span className="wa-art wa-art--chat">
      <span className="wa-msg">
        <small>{file}</small>
        <span className="wa-msg__lines">
          <i />
          <i />
          <i />
        </span>
        <small>{draft}</small>
      </span>
      <span className="wa-btns">
        <span className="wa-btn wa-btn--on">{human}</span>
      </span>
      <span className="wa-status">
        <b>✓</b> {live}
      </span>
    </span>
  )
}

/** A terminal trace: each step as a log line. */
function Terminal({ steps }: { steps: string[] }) {
  return (
    <span className="wa-art wa-art--term">
      <span className="wa-term__bar">
        <i />
        <i />
        <i />
      </span>
      {steps.map((s, i) => (
        <span key={s} className="wa-term__line">
          <b>{String(i + 1).padStart(2, '0')}</b> {s} {i < steps.length - 1 ? <em>ok</em> : <em>200</em>}
        </span>
      ))}
    </span>
  )
}

export function WorkArtifact({ card }: { card: CaseStudyCard }) {
  switch (card.diagram) {
    case 'branch':
      return <Call steps={card.steps} />
    case 'split':
      return <Timeline steps={card.steps} />
    case 'gate':
      return <Approve steps={card.steps} />
    default:
      return <Terminal steps={card.steps} />
  }
}
