'use client'
import Image from 'next/image'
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
  stepList,
  stepItem,
  stepNum,
} from './styles.css'
import { DetailsPageType, ListedItemsType } from '@/lib/types'
import { Information } from './Information'
import { PortionsControl } from './PortionsControl'
import { BackButton } from './BackButton'
import { FavoriteButton } from '../favorites/FavoriteButton'
import { favSlot } from '../favorites/styles.css'
import { FeaturedBadge } from '../featured/FeaturedBadge'
import { isFeatured } from '@/lib/featured'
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
          <h3 className={groupTitle}>{title}</h3>
          {variant === 'steps' ? (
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
                  {item}
                </li>
              ))}
            </ul>
          )}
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
        {isFeatured(id) && <FeaturedBadge />}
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
            <BackButton fallbackHref={`/recipes/${category}`} />
            <div className={recipeTitle}>{title.toUpperCase()}</div>
            <Information recipe={recipe} servings={servings} />
            <div
              style={{
                flexGrow: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: isRightColumnTallerThan100vh
                  ? 'flex-start'
                  : 'space-between',
                gap: 24,
                marginTop: 8,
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
          <div className="px-6 md:px-8">
            <BackButton fallbackHref={`/recipes/${category}`} />
            <div className={recipeTitle}>{title.toUpperCase()}</div>
            <Information recipe={recipe} servings={servings} />
          </div>
          <div>
            <ImageComponent />
          </div>
          <div className="px-6 md:px-8">
            {ingredientsBlock}
          </div>
          <div className="px-6 md:px-8">
            <ListedItems items={steps} variant="steps" />
          </div>
        </div>
      </DetailsPageAnimations>
    </>
  )
}

export { DetailsPage }
