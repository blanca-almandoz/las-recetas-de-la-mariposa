import { notFound } from 'next/navigation'
import recipesData from '../../../public/data/recipes.json'
import { Recipe } from '@/lib/types'
import { COLLECTIONS, getCollection } from '@/lib/collections'
import { CardContainer } from '@/app/ui/card/CardContainer'
import { stylesTitle } from '@/app/ui/card/styles.css'
import { pageWidth } from '@/app/ui/topLevelWrapper/styles.css'
import {
  collectionCards,
  collectionEmpty,
} from '@/app/ui/recommendations/styles.css'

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
    <div style={{ paddingTop: 24, padding: 8 }}>
      <div className={pageWidth}>
        <h1 className={stylesTitle}>{collection.label}</h1>
      </div>
      {result.length ? (
        <div className={collectionCards}>
          <CardContainer recipes={result} />
        </div>
      ) : (
        <div className={pageWidth}>
          <p className={collectionEmpty}>Aún no hay recetas en esta colección.</p>
        </div>
      )}
    </div>
  )
}
