import { RefObject, useEffect, useState } from 'react'
import { nextHeaderState } from '@/lib/headerVisibility'

export function useHideOnScroll(ref: RefObject<HTMLElement>, pathname: string) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let state = { hidden: false, lastY: window.scrollY }
    // Al cambiar de página el header vuelve a estar visible.
    setHidden(false)

    const onScroll = () => {
      // Se acota para ignorar el rebote elástico de iOS al final de la página.
      const maxY = document.documentElement.scrollHeight - window.innerHeight
      const y = Math.max(0, Math.min(window.scrollY, maxY))
      state = nextHeaderState(state, y, ref.current?.offsetHeight ?? 0)
      setHidden(state.hidden)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ref, pathname])

  return hidden
}
