'use client'
import { useFavorites } from './FavoritesProvider'
import { favButton, favButtonActive } from './styles.css'
import clsx from 'clsx'

interface FavoriteButtonProps {
  id: string
  title?: string
}

// Botón de corazón para marcar/desmarcar una receta como favorita.
// Pensado para ir superpuesto sobre una imagen (tarjeta o foto del detalle).
export function FavoriteButton({ id, title }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite, hydrated } = useFavorites()
  const active = hydrated && isFavorite(id)
  const label = `${active ? 'Quitar de' : 'Añadir a'} favoritos${
    title ? `: ${title}` : ''
  }`

  // Está dentro de un <Link> (en las tarjetas): hay que evitar que el clic
  // navegue a la receta.
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(id)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={clsx(favButton, active && favButtonActive)}
      aria-pressed={active}
      aria-label={label}
      title={label}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill={active ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth={2}
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
