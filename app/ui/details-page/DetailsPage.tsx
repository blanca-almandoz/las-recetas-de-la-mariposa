'use client'
import Image from 'next/image'
import Link from 'next/link'
import {
  recipeWrapper,
  recipeWrapperMobile,
  recipeTitle,
  recipeContentImage,
  recipeImage,
  recipeWrapperImage,
  recipeCommentImage,
  leftColumn,
  rightColumn,
  listGroups,
  groupTitle,
  bulletList,
  bulletItem,
  ingredientLink,
  stepList,
  stepItem,
  stepNum,
  groupHeaderGap,
  mobileWhiteBand,
  mobileHeaderStack,
} from './styles.css'
import { DetailsPageType, ListedItemsType } from '@/lib/types'
import { Information } from './Information'
import { PortionsControl } from './PortionsControl'
import { BackButton } from './BackButton'
import { CollectionTags } from '../collections/CollectionTags'
import { FavoriteButton } from '../favorites/FavoriteButton'
import { favSlot } from '../favorites/styles.css'
import { FeaturedBadge } from '../featured/FeaturedBadge'
import { isFeatured } from '@/lib/featured'
import { parseIngredient } from '@/lib/ingredientLinks'
import { useEffect, useMemo, useRef, useState } from 'react'
import { DetailsPageAnimations } from '../animations/DetailsPageAnimations'
import { BLUR_DATA_URL } from '@/lib/image'
import {
  parsePortions,
  scaleIngredients,
  supportsPortionScaling,
} from '@/lib/scaleIngredient'

type ListVariant = 'bullets' | 'steps'

const ListedItems = ({
  items,
  variant = 'bullets',
}: ListedItemsType & { variant?: ListVariant }) => {
  return (
    <div className={listGroups}>
      {Object.entries(items).map(([title, list]) => (
        <div key={title}>
          <h3
            className={
              list.length === 0 ? `${groupTitle} ${groupHeaderGap}` : groupTitle
            }
          >
            {title}
          </h3>
          {list.length > 0 &&
            (variant === 'steps' ? (
              <ol className={stepList}>
                {list.map((item, i) => (
                  <li className={stepItem} key={i}>
                    <span className={stepNum}>{i + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <ul className={bulletList}>
                {list.map((item, i) => (
                  <li className={bulletItem} key={i}>
                    {parseIngredient(item).map((seg, j) =>
                      seg.href ? (
                        <Link key={j} href={seg.href} className={ingredientLink}>
                          {seg.text}
                        </Link>
                      ) : (
                        <span key={j}>{seg.text}</span>
                      )
                    )}
                  </li>
                ))}
              </ul>
            ))}
        </div>
      ))}
    </div>
  )
}

const DetailsPage = ({ recipe }: DetailsPageType) => {
  const {
    id,
    title,
    ingredients,
    steps,
    image,
    imageComment,
    portions,
    category,
  } = recipe[0]

  // El escalado no existe en postres, y solo se ofrece si la base es 2, 4, 6 u 8 comensales.
  const basePortions = parsePortions(portions)
  const canScale = supportsPortionScaling(category, basePortions)
  const [servings, setServings] = useState(basePortions)
  const scaledIngredients = useMemo(
    () => (canScale ? scaleIngredients(ingredients, servings / basePortions) : ingredients),
    [ingredients, servings, basePortions, canScale]
  )

  const rightColumnRef = useRef<HTMLDivElement | null>(null)
  const [isRightColumnTallerThan100vh, setIsRightColumnTallerThan100vh] =
    useState(false)

  useEffect(() => {
    if (rightColumnRef.current) {
      const rightColumnHeight = rightColumnRef.current.offsetHeight
      const viewportHeight = window.innerHeight
      setIsRightColumnTallerThan100vh(rightColumnHeight > viewportHeight)
    }
  }, [])

  const ImageComponent = () => (
    <div className={recipeWrapperImage}>
      <div className={recipeContentImage} style={{ position: 'relative' }}>
        {/* Flecha atrás sobre la foto (solo móvil; en desktop va encima de la columna). */}
        <BackButton variant="overlay" fallbackHref={`/recipes/${category}`} />
        {isFeatured(id) && <FeaturedBadge withBackButton />}
        <Image
          src={image || '/images/default.svg'}
          width={0}
          height={0}
          sizes="(max-width: 887px) 100vw, 50vw"
          quality={90}
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          className={recipeImage}
          alt={title}
        />
        <div className={favSlot}>
          <FavoriteButton id={id} title={title} />
        </div>
      </div>
      {imageComment && (
        <div className={recipeCommentImage}>{imageComment}</div>
      )}
    </div>
  )

  // Elemento (no componente) para que no se remonte al cambiar comensales y no se pierda el foco.
  const ingredientsBlock = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {canScale && <PortionsControl value={servings} onChange={setServings} />}
      <ListedItems items={scaledIngredients} />
    </div>
  )

  return (
    <>
      {/* DESKTOP */}
      <DetailsPageAnimations>
        <div className={recipeWrapper}>
          <div className={leftColumn}>
            <div className={recipeTitle}>{title.toUpperCase()}</div>
            <Information recipe={recipe} servings={servings} />
            <CollectionTags recipe={recipe[0]} />
            <div
              style={{
                flexGrow: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: isRightColumnTallerThan100vh
                  ? 'flex-start'
                  : 'space-between',
                gap: 24,
              }}
            >
              {ingredientsBlock}
            </div>
          </div>
          <div className={rightColumn} ref={rightColumnRef}>
            <ImageComponent />
            <ListedItems items={steps} variant="steps" />
          </div>
        </div>
      </DetailsPageAnimations>

      {/* MOBILE */}
      <DetailsPageAnimations>
        <div className={recipeWrapperMobile}>
          {/* Foto grande, con la flecha atrás, la estrella y el favorito dentro. */}
          <div>
            <ImageComponent />
          </div>
          {/* Cabecera sobre el fondo de la página (gris muy claro): nombre, datos
              y comensales. */}
          <div className={`px-6 md:px-8 ${mobileHeaderStack}`}>
            <div className={recipeTitle}>{title.toUpperCase()}</div>
            <Information recipe={recipe} servings={servings} />
            {canScale && (
              <PortionsControl value={servings} onChange={setServings} />
            )}
          </div>
          {/* Ingredientes y pasos sobre una banda BLANCA a sangre, con divider
              arriba y abajo. */}
          <div className={mobileWhiteBand}>
            <ListedItems items={scaledIngredients} />
            <ListedItems items={steps} variant="steps" />
          </div>
          {/* También en, sobre el fondo de la página (sin banda, sin rectángulo). */}
          <div className="px-6 md:px-8">
            <CollectionTags recipe={recipe[0]} />
          </div>
        </div>
      </DetailsPageAnimations>
    </>
  )
}

export { DetailsPage }
