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
