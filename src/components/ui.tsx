import { Fragment, type ReactNode } from 'react'
import type { Status } from '../content'

/** Heading whose words rise into place when it scrolls into view. */
export function Words({ text, as: Tag = 'h2', className = '', id }: { text: string; as?: 'h1' | 'h2' | 'h3' | 'p'; className?: string; id?: string }) {
  return (
    <Tag id={id} className={`words ${className}`} data-reveal="">
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          <span className="word"><span style={{ '--i': i } as React.CSSProperties}>{word}</span></span>{' '}
        </Fragment>
      ))}
    </Tag>
  )
}

export function Tag({ status }: { status: Status }) {
  const label = { built: 'Implemented', demo: 'Working demo', partial: 'Partly working', concept: 'Concept' }[status]
  return <span className={`tag tag-${status}`}>{label}</span>
}

export function SectionHead({ id, title, children }: { id: string; title: string; children?: ReactNode }) {
  return (
    <header className="section-head">
      <Words id={`${id}-title`} text={title} className="h2" />
      {children && <div className="lede" data-reveal="">{children}</div>}
    </header>
  )
}

/** The brand's recurring line: a heartbeat that turns into a skyline. */
export function PulseRule() {
  return (
    <svg className="pulse-rule" data-reveal="" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength={1} vectorEffect="non-scaling-stroke" d="M0 42H330L346 42L360 18L380 56L396 30L406 42H640V26H668V42H684V8H712V42H724V32H760V42H778V16H790V4H800V16H812V42H830V28H872V42H1200" />
    </svg>
  )
}
