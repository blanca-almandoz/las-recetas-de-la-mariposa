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
  hasTitle?: boolean
  hasHorizontalScroll?: boolean
  // Oculta la insignia de estrella en las tarjetas (p. ej. en la colección
  // "Recetas estrella", donde todas lo son y la estrella sobra).
  hideFeaturedBadge?: boolean
}

const CardContainer = ({
  recipes,
  hasHorizontalScroll = false,
  hasTitle = false,
  hideFeaturedBadge = false,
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
                pathname={`/recipes/${recipe.category}/${slugify(recipe.title)}`}
                hideFeaturedBadge={hideFeaturedBadge}
              />
            </DetailsPageAnimations>
          </div>
        ))}
      </div>
    </TopLevelWrapper>
  )
}

export { CardContainer }
