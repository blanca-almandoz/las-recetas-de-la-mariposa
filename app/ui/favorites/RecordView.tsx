'use client'
import { useEffect } from 'react'
import { useFavorites } from './FavoritesProvider'

// Componente invisible: registra la receta en "vistos recientemente" al abrir
// su página de detalle.
export function RecordView({ id }: { id: string }) {
  const { addRecent } = useFavorites()

  useEffect(() => {
    addRecent(id)
  }, [id, addRecent])

  return null
}
