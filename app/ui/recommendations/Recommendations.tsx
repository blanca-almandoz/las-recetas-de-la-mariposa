import Link from 'next/link'
import { COLLECTIONS } from '@/lib/collections'
import { TopLevelWrapper } from '../topLevelWrapper/TopLevelWrapper'
import { collectionIcon } from '../collections/CollectionIcon'
import {
  recSection,
  recHeading,
  recSubtitle,
  recChips,
  recChipLink,
} from './styles.css'

// Sección del home (banda verde suave): solo chips (sin cards). Cada chip lleva
// a la página de esa colección. Dentro de TopLevelWrapper para respetar los
// márgenes de la página igual que el resto de secciones.
export function Recommendations() {
  return (
    <TopLevelWrapper>
      <section className={recSection} aria-labelledby="recomendaciones-heading">
        <h2 id="recomendaciones-heading" className={recHeading}>
          Para inspirarte
        </h2>
        <p className={recSubtitle}>Colecciones de la casa</p>
        <div className={recChips}>
          {COLLECTIONS.map((collection) => (
            <Link
              key={collection.slug}
              href={`/coleccion/${collection.slug}`}
              className={recChipLink}
            >
              {collectionIcon(collection.slug)}
              {collection.label}
            </Link>
          ))}
        </div>
      </section>
    </TopLevelWrapper>
  )
}
