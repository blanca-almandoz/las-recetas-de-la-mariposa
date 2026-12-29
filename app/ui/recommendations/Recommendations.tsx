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

const StarIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="#F5B301"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M12 2.2l2.95 5.98 6.6.96-4.78 4.66 1.13 6.57L12 17.25l-5.9 3.1 1.13-6.57L2.45 9.14l6.6-.96z" />
  </svg>
)

const TreeIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinejoin="round"
    strokeLinecap="round"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M12 3l4 4l-2 1l4 4l-3 1l4 4h-14l4 -4l-3 -1l4 -4l-2 -1z" />
    <path d="M12 17v4" />
  </svg>
)

const iconFor = (slug: string) => {
  if (slug === 'recetas-estrella') return <StarIcon />
  if (slug === 'navidad') return <TreeIcon />
  return null
}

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
              {iconFor(collection.slug)}
              {collection.label}
            </Link>
          ))}
        </div>
      </section>
    </TopLevelWrapper>
  )
}
