import Link from 'next/link'
import { COLLECTIONS } from '@/lib/collections'
import { Recipe } from '@/lib/types'
import { collectionIcon } from './CollectionIcon'
import { tagsWrap, tagsLabel, tagsRow, tagPill } from './styles.css'

// Muestra, en el detalle de la receta, las colecciones a las que pertenece.
// Cada etiqueta enlaza a la página de esa colección. Si la receta no está en
// ninguna, no renderiza nada.
export function CollectionTags({ recipe }: { recipe: Recipe }) {
  const memberships = COLLECTIONS.filter((collection) =>
    collection.match(recipe)
  )

  if (memberships.length === 0) return null

  return (
    <div className={tagsWrap}>
      <p className={tagsLabel}>También en</p>
      <div className={tagsRow}>
        {memberships.map((collection) => (
          <Link
            key={collection.slug}
            href={`/coleccion/${collection.slug}`}
            className={tagPill}
          >
            {collectionIcon(collection.slug)}
            {collection.label}
          </Link>
        ))}
      </div>
    </div>
  )
}
