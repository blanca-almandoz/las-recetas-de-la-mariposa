import { notFound } from 'next/navigation'
import recipesData from '../../../public/data/recipes.json'
import { Recipe } from '@/lib/types'
import { COLLECTIONS, getCollection } from '@/lib/collections'
import { CardContainer } from '@/app/ui/card/CardContainer'
import { stylesTitle } from '@/app/ui/card/styles.css'

const recipes = recipesData as unknown as Recipe[]
import {
  collectionCards,
  collectionEmpty,
} from '@/app/ui/recommendations/styles.css'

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
      <h1 className={stylesTitle}>{collection.label}</h1>
      {result.length ? (
        <div className={collectionCards}>
          <CardContainer recipes={result} />
        </div>
      ) : (
        <p className={collectionEmpty}>Aún no hay recetas en esta colección.</p>
      )}
    </div>
  )
}
