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

// Estantería del home: muestra una fila de recetas (favoritas o vistas
// recientemente) leyendo los ids guardados en localStorage. No renderiza nada
// hasta la hidratación ni cuando la lista está vacía, así que para un usuario
// nuevo el home se ve igual que siempre. Usa tarjetas compactas (más pequeñas).
export function Shelf({
  kind,
  title,
  recipes,
}: {
  kind: 'favorites' | 'recent'
  title: string
  recipes: ShelfRecipe[]
}) {
  const { favorites, recent, hydrated, clearFavorites, clearRecent } =
    useFavorites()
  if (!hydrated) return null

  const ids = kind === 'favorites' ? favorites : recent
  if (!ids.length) return null

  const byId = new Map(recipes.map((r) => [r.id, r]))
  const items = ids
    .map((id) => byId.get(id))
    .filter((r): r is ShelfRecipe => Boolean(r))
  if (!items.length) return null

  const asCarousel = items.length > CAROUSEL_THRESHOLD
  const clear = kind === 'favorites' ? clearFavorites : clearRecent
  const clearLabel = kind === 'favorites' ? 'Vaciar favoritos' : 'Borrar historial'
  const confirmText =
    kind === 'favorites'
      ? '¿Quitar todas las recetas de favoritos?'
      : '¿Borrar el historial de recetas vistas?'

  const handleClear = () => {
    if (window.confirm(confirmText)) clear()
  }

  return (
    <TopLevelWrapper>
      <div className={shelfHeader}>
        <div className={stylesTitle}>{title}</div>
        <button type="button" className={clearButton} onClick={handleClear}>
          {clearLabel}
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
