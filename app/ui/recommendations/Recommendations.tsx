import Link from 'next/link'
import { COLLECTIONS } from '@/lib/collections'
import { TopLevelWrapper } from '../topLevelWrapper/TopLevelWrapper'
import {
  recSection,
  recHeading,
  recSubtitle,
  recChips,
  recChipLink,
} from './styles.css'

// Sección del home (banda verde suave): solo chips (sin cards). Cada chip lleva
// a la página de esa colección. Va dentro de TopLevelWrapper para respetar los
// márgenes de la página igual que el resto de secciones.
export function Recommendations() {
  return (
    <TopLevelWrapper>
      <section className={recSection} aria-labelledby="recomendaciones-heading">
        <h2 id="recomendaciones-heading" className={recHeading}>
          ¿Qué te apetece comer hoy?
        </h2>
        <p className={recSubtitle}>Colecciones de la casa</p>
        <div className={recChips}>
          {COLLECTIONS.map((collection) => (
            <Link
              key={collection.slug}
              href={`/coleccion/${collection.slug}`}
              className={recChipLink}
            >
              {collection.label}
            </Link>
          ))}
        </div>
      </section>
    </TopLevelWrapper>
  )
}
