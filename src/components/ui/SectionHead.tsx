import type { ReactNode } from 'react'

type Props = {
  /** First line — set in ink. */
  lead: string
  /** Second line — set in the accent. Together they read as one heading. */
  trail: string
  children?: ReactNode
  /** Optional link rendered opposite the heading, as in the references. */
  aside?: ReactNode
}

/**
 * The two-tone heading both references use: the first word in ink, the second
 * in the accent, stacked rather than hung in a left margin.
 */
export function SectionHead({ lead, trail, children, aside }: Props) {
  return (
    <div className="sechead">
      <div className="sechead__main">
        <h2 className="sechead__title">
          <span className="sechead__lead">{lead}</span>{' '}
          <span className="sechead__trail">{trail}</span>
        </h2>
        {children ? <p className="lede sechead__lede">{children}</p> : null}
      </div>
      {aside ? <div className="sechead__aside">{aside}</div> : null}
    </div>
  )
}
