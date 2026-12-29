import { notFound } from 'next/navigation'
import recipesData from '../../../public/data/recipes.json'
import { Recipe } from '@/lib/types'
import { COLLECTIONS, getCollection } from '@/lib/collections'
import { CategoryFilters } from '@/app/ui/categories/CategoryFilters'
import { BackButton } from '@/app/ui/details-page/BackButton'
import { stylesTitle } from '@/app/ui/card/styles.css'
import { pageWidth } from '@/app/ui/topLevelWrapper/styles.css'

const recipes = recipesData as unknown as Recipe[]

type RouteParams = { slug: string }

export function generateStaticParams() {
  return COLLECTIONS.map((collection) => ({ slug: collection.slug }))
}

export function generateMetadata({ params }: { params: RouteParams }) {
  const collection = getCollection(params.slug)
  return { title: collection ? collection.label : 'Colección' }
}

export default function Page({ params }: { params: RouteParams }) {
  const collection = getCollection(params.slug)
  if (!collection) notFound()

  const result = recipes.filter(collection.match)

  return (
    <div
      style={{
        paddingTop: 24,
        paddingBottom: 8,
        paddingLeft: 8,
        paddingRight: 8,
      }}
    >
      <div className={pageWidth}>
        <BackButton fallbackHref="/" />
        <h1 className={stylesTitle}>{collection.label}</h1>
      </div>
      {/* En la colección "Recetas estrella" todas lo son, así que no repetimos
          la insignia en cada tarjeta (sí sale al abrir la receta). */}
      <CategoryFilters
        recipes={result}
        hideFeaturedBadge={collection.slug === 'recetas-estrella'}
      />
    </div>
  )
}
