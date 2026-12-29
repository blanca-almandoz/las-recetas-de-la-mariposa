import { style } from '@vanilla-extract/css'
import { vars } from '@/theme.css'

// Banda verde suave (propuesta A). Panel redondeado que ocupa el ancho del
// contenido, igual que el resto de secciones.
export const recSection = style({
  marginTop: 36,
  backgroundColor: vars.color.primary.soft,
  borderRadius: 16,
  padding: '26px 28px',
  '@media': {
    'screen and (max-width: 639px)': {
      marginTop: 28,
      padding: '22px 18px',
    },
  },
})

export const recHeading = style({
  margin: 0,
  fontSize: 21,
  fontWeight: 700,
  letterSpacing: 0.3,
  color: vars.color.body,
})

export const recSubtitle = style({
  margin: '4px 0 0',
  fontSize: 14,
  color: vars.color.primary.dark,
})

export const recChips = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 10,
  marginTop: 16,
  '@media': {
    'screen and (max-width: 639px)': {
      gap: 8,
    },
  },
})

// Chip-enlace: pastilla blanca sobre el verde suave; al pasar por encima se
// rellena de verde.
export const recChipLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  height: 38,
  padding: '0 16px',
  borderRadius: 999,
  backgroundColor: vars.color.white,
  color: vars.color.primary.dark,
  fontSize: 14,
  fontWeight: 600,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  boxShadow: '0 2px 8px -4px rgba(41, 45, 68, .3)',
  transition: 'background .15s, color .15s, box-shadow .15s',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.primary.dark,
      color: vars.color.white,
      boxShadow: '0 4px 12px -6px rgba(41, 45, 68, .45)',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.primary.dark}`,
      outlineOffset: 2,
    },
  },
  '@media': {
    'screen and (max-width: 639px)': {
      height: 34,
      padding: '0 13px',
      fontSize: 13,
    },
  },
})

// Recupera parte del paddingTop:64 del TopLevelWrapper (igual que en categorías)
// para que no quede un hueco enorme entre el título de la colección y las cards.
export const collectionCards = style({
  marginTop: -44,
  '@media': {
    'screen and (max-width: 639px)': {
      marginTop: -8,
    },
  },
})

export const collectionEmpty = style({
  color: vars.color.utility[500],
  fontSize: 15,
  padding: '16px 0',
})
