import Link from 'next/link'
import { COLLECTIONS } from '@/lib/collections'
import { stylesTitle } from '../card/styles.css'
import { recSection, recChips, recChipLink } from './styles.css'

// Sección del home: solo chips (sin cards). Cada chip lleva a la página de esa
// colección, donde se listan sus recetas.
export function Recommendations() {
  return (
    <section className={recSection} aria-labelledby="recomendaciones-heading">
      <h2 id="recomendaciones-heading" className={stylesTitle}>
        ¿Qué quieres comer hoy?
      </h2>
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
  )
}
