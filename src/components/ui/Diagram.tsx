import type { Architecture } from '../../types'

/**
 * Hand-built flow diagram. It exists to explain how a request actually moves
 * through a system — never as decoration. Lanes read left-to-right on wide
 * viewports and top-to-bottom on narrow ones, and the whole thing degrades to
 * an ordered list for assistive technology via the caption and node order.
 */
export function Diagram({ architecture, title }: { architecture: Architecture; title: string }) {
  return (
    <figure className="diagram" aria-labelledby={`${title}-diagram-caption`}>
      <div className="diagram__lanes">
        {architecture.lanes.map((lane, laneIndex) => (
          <div className="diagram__lane" key={lane.caption ?? laneIndex}>
            {lane.caption ? <p className="label diagram__lane-caption">{lane.caption}</p> : null}
            <ol className="diagram__nodes">
              {lane.nodes.map((node, nodeIndex) => (
                <li
                  className="diagram__node"
                  data-kind={node.kind ?? 'step'}
                  key={node.id}
                  data-first={nodeIndex === 0 || undefined}
                >
                  <span className="diagram__label">{node.label}</span>
                  {node.note ? <span className="diagram__note">{node.note}</span> : null}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <figcaption className="diagram__caption" id={`${title}-diagram-caption`}>
        {architecture.summary}
      </figcaption>
    </figure>
  )
}
