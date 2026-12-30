import { RefObject, useEffect, useRef, useState } from 'react'
import {
  isStickyHeader,
  nextHeaderState,
  shouldScrollToTop,
} from '@/lib/headerVisibility'

export function useHideOnScroll(ref: RefObject<HTMLElement>, pathname: string) {
  const [hidden, setHidden] = useState(false)
  const [sticky, setSticky] = useState(false)
  const previousPath = useRef(pathname)
  // Ruta a la que se ha llegado con Atrás/Adelante.
  const historyPath = useRef<string | null>(null)

  useEffect(() => {
    const onPopState = () => {
      historyPath.current = window.location.pathname
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (
      shouldScrollToTop(previousPath.current, pathname, historyPath.current)
    ) {
      window.scrollTo(0, 0)
    }
    previousPath.current = pathname
    historyPath.current = null
  }, [pathname])

  useEffect(() => {
    const update = () =>
      setSticky(
        isStickyHeader(
          pathname,
          document.documentElement.scrollHeight,
          window.innerHeight
        )
      )

    // El alto cambia al filtrar, al buscar o al cargar contenido.
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    window.addEventListener('resize', update)
    update()

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [pathname])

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

  return { sticky, hidden: sticky && hidden }
}
