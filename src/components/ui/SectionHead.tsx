import type { ReactNode } from 'react'
import { SplitText } from './SplitText'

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
          <SplitText className="sechead__lead" text={lead} />{' '}
          <SplitText className="sechead__trail" text={trail} />
        </h2>
        {children ? <p className="lede sechead__lede">{children}</p> : null}
      </div>
      {aside ? <div className="sechead__aside">{aside}</div> : null}
    </div>
  )
}
