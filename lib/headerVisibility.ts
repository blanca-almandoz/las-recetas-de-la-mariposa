// Píxeles mínimos de desplazamiento para cambiar de estado (evita parpadeos).
export const SCROLL_THRESHOLD = 8

export type HeaderScrollState = { hidden: boolean; lastY: number }

// Esconde el header al bajar y lo muestra al subir, a cualquier altura.
export function nextHeaderState(
  state: HeaderScrollState,
  y: number,
  headerHeight: number
): HeaderScrollState {
  // Arriba del todo el header siempre está visible.
  if (y <= headerHeight) return { hidden: false, lastY: y }

  const delta = y - state.lastY
  // No se actualiza lastY: así los desplazamientos lentos se van acumulando.
  if (Math.abs(delta) < SCROLL_THRESHOLD) return state

  return { hidden: delta > 0, lastY: y }
}

// Next no vuelve arriba al navegar si el contenido nuevo ya "se ve", aunque
// esté tapado por el header sticky. En Atrás/Adelante se respeta el scroll.
export function shouldScrollToTop(
  previousPath: string,
  path: string,
  historyPath: string | null
) {
  return previousPath !== path && historyPath !== path
}

// Páginas con muchas recetas: categoría, colección y búsqueda.
const LIST_PATH = /^\/(recipes\/[^/]+|coleccion\/[^/]+|search)\/?$/

// Pantallas de alto a partir de las cuales el scroll se considera largo.
export const LONG_SCROLL_SCREENS = 2

export function isStickyHeader(
  path: string,
  pageHeight: number,
  viewportHeight: number
) {
  return (
    LIST_PATH.test(path) && pageHeight > viewportHeight * LONG_SCROLL_SCREENS
  )
}
