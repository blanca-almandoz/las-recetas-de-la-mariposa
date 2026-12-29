import { Fragment } from 'react'
import { timeConvert } from '@/lib/utils'
import { DetailsPageType } from '@/lib/types'
import { parsePortions } from '@/lib/scaleIngredient'
import { infoRow, infoItem, infoDivider } from './styles.css'
import { TimerSolid, PortionsSolid, DifficultyBars, CookHatSolid } from '../SVG'

type InformationProps = DetailsPageType & {
  /** Comensales elegidos por el usuario; si no se pasa, se muestran los de la receta. */
  servings?: number
}

export const Information = ({ recipe, servings }: InformationProps) => {
  const { time, difficulty, author, portions } = recipe[0]

  const items = [
    { key: 'timer', icon: <TimerSolid />, label: timeConvert(time) },
    {
      key: 'portions',
      icon: <PortionsSolid />,
      label: `${servings ?? parsePortions(portions)}`,
    },
    { key: 'difficulty', icon: <DifficultyBars level={difficulty} />, label: difficulty },
    { key: 'hat', icon: <CookHatSolid />, label: author },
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
