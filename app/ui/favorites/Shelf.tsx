'use client'
import { useFavorites } from './FavoritesProvider'
import { Card } from '../card/Card'
import { TopLevelWrapper } from '../topLevelWrapper/TopLevelWrapper'
import { stylesTitle } from '../card/styles.css'
import {
  shelfHeader,
  clearButton,
  carousel,
  carouselItem,
  shelfGrid,
} from './styles.css'
import { slugify } from '@/lib/slug'

export interface ShelfRecipe {
  id: string
  title: string
  time: string
  image: string
  category: string
  difficulty: string
}

// A partir de este número de recetas, la estantería pasa a carrusel horizontal
// (una sola fila con scroll) en vez de rejilla.
const CAROUSEL_THRESHOLD = 4

// Estantería de favoritos del home: lee los ids guardados en localStorage. No
// renderiza nada hasta la hidratación ni cuando no hay favoritos, así que para
// un usuario nuevo el home se ve igual que siempre. Usa tarjetas compactas.
export function Shelf({
  title,
  recipes,
}: {
  title: string
  recipes: ShelfRecipe[]
}) {
  const { favorites, hydrated, clearFavorites } = useFavorites()
  if (!hydrated) return null
  if (!favorites.length) return null

  const byId = new Map(recipes.map((r) => [r.id, r]))
  const items = favorites
    .map((id) => byId.get(id))
    .filter((r): r is ShelfRecipe => Boolean(r))
  if (!items.length) return null

  const asCarousel = items.length > CAROUSEL_THRESHOLD

  const handleClear = () => {
    if (window.confirm('¿Quitar todas las recetas de favoritos?')) {
      clearFavorites()
    }
  }

  return (
    <TopLevelWrapper>
      <div className={shelfHeader}>
        <div className={stylesTitle}>{title}</div>
        <button type="button" className={clearButton} onClick={handleClear}>
          Vaciar favoritos
        </button>
      </div>
      <div className={asCarousel ? carousel : shelfGrid}>
        {items.map((r) => (
          <div key={r.id} className={asCarousel ? carouselItem : undefined}>
            <Card
              id={r.id}
              title={r.title}
              time={r.time}
              image={r.image}
              category={r.category}
              difficulty={r.difficulty}
              pathname={`recipes/${r.category}/${slugify(r.title)}`}
              compact
            />
          </div>
        ))}
      </div>
    </TopLevelWrapper>
  )
}
