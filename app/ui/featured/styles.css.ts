import { style } from '@vanilla-extract/css'

// Insignia de receta estrella: estrella dorada sobre círculo blanco.
// En desktop va arriba a la izquierda de la imagen (el corazón de favorito va
// arriba a la derecha). En móvil la esquina superior izquierda la ocupa la
// flecha de "Atrás", así que la estrella baja a la esquina inferior izquierda.
export const featuredBadge = style({
  position: 'absolute',
  top: 10,
  left: 10,
  zIndex: 3,
  width: 36,
  height: 36,
  borderRadius: '50%',
  backgroundColor: '#fff',
  boxShadow: '0 2px 6px rgba(41, 45, 68, .25)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '@media': {
    'screen and (max-width: 767px)': {
      top: 'auto',
      bottom: 10,
      left: 10,
    },
  },
})
