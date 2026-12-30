import { vars } from '@/theme.css'
import { style } from '@vanilla-extract/css'

export const backButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  alignSelf: 'flex-start',
  padding: 4,
  marginLeft: -4,
  marginBottom: 4,
  '@media': {
    'screen and (max-width: 767px)': {
      marginBottom: 8,
    },
  },
  border: 'none',
  backgroundColor: 'transparent',
  color: vars.color.primary.dark,
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      opacity: 0.8,
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.primary.dark}`,
      outlineOffset: 2,
      borderRadius: 4,
    },
  },
})

// Variante "overlay": círculo blanco sobre la foto, arriba a la izquierda.
// Oculta por defecto; solo aparece en móvil (en desktop la flecha va encima
// de la columna).
export const backButtonOverlay = style({
  position: 'absolute',
  top: 12,
  left: 12,
  zIndex: 3,
  width: 40,
  height: 40,
  display: 'none',
  alignItems: 'center',
  justifyContent: 'center',
  border: 'none',
  borderRadius: '50%',
  // Fondo translúcido y desenfocado: más suave sobre la foto que un blanco sólido.
  backgroundColor: 'rgba(255, 255, 255, 0.55)',
  backdropFilter: 'blur(6px)',
  WebkitBackdropFilter: 'blur(6px)',
  color: vars.color.body,
  cursor: 'pointer',
  boxShadow: '0 1px 4px rgba(41, 45, 68, 0.14)',
  '@media': {
    'screen and (max-width: 767px)': {
      display: 'inline-flex',
    },
  },
  selectors: {
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.75)',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.primary.dark}`,
      outlineOffset: 2,
    },
  },
})
