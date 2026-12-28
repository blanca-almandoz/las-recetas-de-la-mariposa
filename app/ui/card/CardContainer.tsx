import { Recipe } from '@/lib/types'
import {
  wrapperContent,
  horizontalScroll,
  horizontalItem,
} from '../topLevelWrapper/styles.css'
import { TopLevelWrapper } from '../topLevelWrapper/TopLevelWrapper'
import { DetailsPageAnimations } from '../animations/DetailsPageAnimations'
import { Card } from './Card'
import { stylesTitle } from './styles.css'
import { slugify } from '@/lib/slug'
import clsx from 'clsx'

interface CardContainerType {
  recipes: Recipe[]
  hasCategory?: boolean
  hasTitle?: boolean
  hasHorizontalScroll?: boolean
}

const CardContainer = ({
  recipes,
  hasCategory = false,
  hasHorizontalScroll = false,
  hasTitle = false,
}: CardContainerType) => {
  return (
    <TopLevelWrapper>
      {hasTitle && <div className={stylesTitle}>Novedades</div>}
      <div
        className={clsx(
          wrapperContent,
          hasHorizontalScroll && horizontalScroll
        )}
      >
        {recipes.map((recipe: Recipe) => (
          <div
            key={recipe.id}
            className={hasHorizontalScroll ? horizontalItem : undefined}
          >
            <DetailsPageAnimations>
              <Card
                key={recipe.id}
                id={recipe.id}
                title={recipe.title}
                time={recipe.time}
                image={recipe.image}
                category={recipe.category}
                difficulty={recipe.difficulty}
                pathname={
                  hasCategory
                    ? `${recipe.category}/${slugify(recipe.title)}`
                    : `recipes/${recipe.category}/${slugify(recipe.title)}`
                }
              />
            </DetailsPageAnimations>
          </div>
        ))}
      </div>
    </TopLevelWrapper>
  )
}

export { CardContainer }
