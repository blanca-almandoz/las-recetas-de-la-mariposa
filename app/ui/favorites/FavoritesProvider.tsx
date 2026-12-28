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
const RECENT_KEY = 'recetas:recent'
const RECENT_MAX = 12

interface FavoritesContextValue {
  hydrated: boolean
  favorites: string[]
  recent: string[]
  isFavorite: (id: string) => boolean
  toggleFavorite: (id: string) => void
  addRecent: (id: string) => void
  clearFavorites: () => void
  clearRecent: () => void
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
  const [recent, setRecent] = useState<string[]>([])

  // Cargar desde localStorage tras el montaje (evita desajustes de hidratación).
  useEffect(() => {
    setFavorites(read(FAV_KEY))
    setRecent(read(RECENT_KEY))
    setHydrated(true)
  }, [])

  // Mantener sincronizadas varias pestañas abiertas.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === FAV_KEY) setFavorites(read(FAV_KEY))
      if (e.key === RECENT_KEY) setRecent(read(RECENT_KEY))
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

  const addRecent = useCallback((id: string) => {
    setRecent((prev) => {
      const next = [id, ...prev.filter((x) => x !== id)].slice(0, RECENT_MAX)
      write(RECENT_KEY, next)
      return next
    })
  }, [])

  const clearFavorites = useCallback(() => {
    setFavorites([])
    write(FAV_KEY, [])
  }, [])

  const clearRecent = useCallback(() => {
    setRecent([])
    write(RECENT_KEY, [])
  }, [])

  const isFavorite = useCallback(
    (id: string) => favorites.includes(id),
    [favorites]
  )

  const value = useMemo(
    () => ({
      hydrated,
      favorites,
      recent,
      isFavorite,
      toggleFavorite,
      addRecent,
      clearFavorites,
      clearRecent,
    }),
    [
      hydrated,
      favorites,
      recent,
      isFavorite,
      toggleFavorite,
      addRecent,
      clearFavorites,
      clearRecent,
    ]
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
