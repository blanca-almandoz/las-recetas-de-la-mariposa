import { style } from '@vanilla-extract/css'

// Insignia de receta estrella: estrella dorada sobre círculo blanco, arriba a la
// izquierda de la imagen (el corazón de favorito va a la derecha).
export const featuredBadge = style({
  position: 'absolute',
  top: 10,
  left: 10,
  zIndex: 3,
  width: 30,
  height: 30,
  borderRadius: '50%',
  backgroundColor: '#fff',
  boxShadow: '0 2px 6px rgba(41, 45, 68, .25)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})
