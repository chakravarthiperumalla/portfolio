import { skillGroups } from '../data/record'
import { SectionHead } from './ui/SectionHead'
import { TechMarquee } from './ui/TechMarquee'

/**
 * The stack, as a tabular spec sheet — one row per area, hairline rules
 * between. No proficiency percentages: they measure nothing.
 */
export function Skills() {
  return (
    <section className="section skills" id="skills">
      <TechMarquee />

      <div className="page">
        <SectionHead lead="The" trail="Stack">
          Every technology below appears in the résumé or in a public repository. The strip above
          runs through the ones that ship a brand mark.
        </SectionHead>

        <table className="spec">
          <caption className="sr-only">Technical skills by area</caption>
          <tbody>
            {skillGroups.map((group) => (
              <tr className="spec__row" key={group.heading}>
                <th className="spec__key" scope="row">
                  {group.heading}
                </th>
                <td className="spec__value">
                  <ul className="tag-list">
                    {group.items.map((item) => (
                      <li className="tag spec__item" key={item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
