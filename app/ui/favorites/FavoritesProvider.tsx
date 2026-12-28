'use client'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

const FAV_KEY = 'recetas:favorites'

interface FavoritesContextValue {
  hydrated: boolean
  favorites: string[]
  isFavorite: (id: string) => boolean
  toggleFavorite: (id: string) => void
  clearFavorites: () => void
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null)

// Lectura/escritura defensivas: localStorage puede fallar (modo privado,
// cuota, SSR), así que nunca dejamos que rompa la app.
function read(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string')
      : []
  } catch {
    return []
  }
}

function write(key: string, value: string[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* sin persistencia, seguimos en memoria */
  }
}

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false)
  const [favorites, setFavorites] = useState<string[]>([])

  // Cargar desde localStorage tras el montaje (evita desajustes de hidratación).
  useEffect(() => {
    setFavorites(read(FAV_KEY))
    setHydrated(true)
  }, [])

  // Mantener sincronizadas varias pestañas abiertas.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === FAV_KEY) setFavorites(read(FAV_KEY))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [id, ...prev]
      write(FAV_KEY, next)
      return next
    })
  }, [])

  const clearFavorites = useCallback(() => {
    setFavorites([])
    write(FAV_KEY, [])
  }, [])

  const isFavorite = useCallback(
    (id: string) => favorites.includes(id),
    [favorites]
  )

  const value = useMemo(
    () => ({ hydrated, favorites, isFavorite, toggleFavorite, clearFavorites }),
    [hydrated, favorites, isFavorite, toggleFavorite, clearFavorites]
  )

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) {
    throw new Error('useFavorites debe usarse dentro de <FavoritesProvider>')
  }
  return ctx
}
