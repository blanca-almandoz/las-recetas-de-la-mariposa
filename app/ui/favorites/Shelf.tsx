'use client'
import clsx from 'clsx'
import { useFavorites } from './FavoritesProvider'
import { Card } from '../card/Card'
import { TopLevelWrapper } from '../topLevelWrapper/TopLevelWrapper'
import { stylesTitle } from '../card/styles.css'
import {
  wrapperContent,
  horizontalScroll,
  horizontalItem,
} from '../topLevelWrapper/styles.css'

export interface ShelfRecipe {
  id: string
  title: string
  time: string
  image: string
  category: string
  difficulty: string
}

// Estantería del home: muestra una fila de recetas (favoritas o vistas
// recientemente) leyendo los ids guardados en localStorage. No renderiza nada
// hasta la hidratación ni cuando la lista está vacía, así que para un usuario
// nuevo el home se ve igual que siempre.
export function Shelf({
  kind,
  title,
  recipes,
}: {
  kind: 'favorites' | 'recent'
  title: string
  recipes: ShelfRecipe[]
}) {
  const { favorites, recent, hydrated } = useFavorites()
  if (!hydrated) return null

  const ids = kind === 'favorites' ? favorites : recent
  if (!ids.length) return null

  const byId = new Map(recipes.map((r) => [r.id, r]))
  const items = ids
    .map((id) => byId.get(id))
    .filter((r): r is ShelfRecipe => Boolean(r))
  if (!items.length) return null

  return (
    <TopLevelWrapper>
      <div className={stylesTitle}>{title}</div>
      <div className={clsx(wrapperContent, horizontalScroll)}>
        {items.map((r) => (
          <div key={r.id} className={horizontalItem}>
            <Card
              id={r.id}
              title={r.title}
              time={r.time}
              image={r.image}
              category={r.category}
              difficulty={r.difficulty}
              pathname={`recipes/${r.category}/${r.id}`}
            />
          </div>
        ))}
      </div>
    </TopLevelWrapper>
  )
}
