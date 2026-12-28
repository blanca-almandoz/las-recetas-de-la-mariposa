import { style } from '@vanilla-extract/css'
import { vars } from '@/theme.css'

// Contenedor que posiciona el corazón arriba a la derecha sobre una imagen
// (tarjeta o foto del detalle).
export const favSlot = style({
  position: 'absolute',
  top: 10,
  right: 10,
  zIndex: 3,
})

export const favButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 36,
  height: 36,
  borderRadius: '50%',
  border: 'none',
  cursor: 'pointer',
  color: '#fff',
  background: 'rgba(41, 45, 68, .45)',
  backdropFilter: 'blur(4px)',
  WebkitBackdropFilter: 'blur(4px)',
  transition: 'transform .15s, background .15s, color .15s',
  selectors: {
    '&:hover': {
      transform: 'scale(1.08)',
      background: 'rgba(41, 45, 68, .6)',
    },
    '&:active': {
      transform: 'scale(.94)',
    },
  },
})

export const favButtonActive = style({
  color: '#ff4d6d',
})

// Cabecera de una estantería: título a la izquierda, acción (vaciar) a la derecha.
export const shelfHeader = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
})

// Botón de texto discreto para vaciar la lista.
export const clearButton = style({
  border: 'none',
  background: 'transparent',
  color: vars.color.utility[500],
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
  padding: '4px 8px',
  borderRadius: 8,
  whiteSpace: 'nowrap',
  transition: 'color .15s, background .15s',
  selectors: {
    '&:hover': {
      color: vars.color.body,
      background: vars.color.utility[200],
    },
  },
})

// Carrusel horizontal: una sola fila con scroll. Se usa cuando hay más de 4
// recetas en la estantería.
export const carousel = style({
  display: 'flex',
  gap: 16,
  overflowX: 'auto',
  paddingBottom: 8,
  scrollSnapType: 'x proximity',
  WebkitOverflowScrolling: 'touch',
})

export const carouselItem = style({
  flex: '0 0 185px',
  scrollSnapAlign: 'start',
  '@media': {
    'screen and (max-width: 639px)': {
      flex: '0 0 150px',
    },
  },
})

// Rejilla compacta para las estanterías con 4 recetas o menos: columnas más
// estrechas que la rejilla general del home, para que las tarjetas se vean
// más pequeñas.
export const shelfGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 185px))',
  gap: 16,
  '@media': {
    'screen and (max-width: 639px)': {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
  },
})

export const srOnly = style({
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
})
