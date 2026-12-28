import { style } from '@vanilla-extract/css'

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
