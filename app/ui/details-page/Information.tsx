import { Fragment } from 'react'
import { timeConvert } from '@/lib/utils'
import { DetailsPageType } from '@/lib/types'
import { parsePortions } from '@/lib/scaleIngredient'
import { infoRow, infoItem, infoDivider } from './styles.css'
import { TimerLine, PortionsLine, DifficultyBars, CookHatLine } from '../SVG'

type InformationProps = DetailsPageType & {
  /** Comensales elegidos por el usuario; si no se pasa, se muestran los de la receta. */
  servings?: number
}

export const Information = ({ recipe, servings }: InformationProps) => {
  const { time, difficulty, author, portions } = recipe[0]

  const items = [
    { key: 'timer', icon: <TimerLine />, label: timeConvert(time) },
    {
      key: 'portions',
      icon: <PortionsLine />,
      label: `${servings ?? parsePortions(portions)}`,
    },
    { key: 'difficulty', icon: <DifficultyBars level={difficulty} />, label: difficulty },
    { key: 'hat', icon: <CookHatLine />, label: author },
  ].filter((item) => item.label)

  return (
    <div className={infoRow}>
      {items.map((item, index) => (
        <Fragment key={item.key}>
          {index > 0 && <span className={infoDivider} aria-hidden="true" />}
          <span className={infoItem}>
            {item.icon}
            <span>{item.label}</span>
          </span>
        </Fragment>
      ))}
    </div>
  )
}
