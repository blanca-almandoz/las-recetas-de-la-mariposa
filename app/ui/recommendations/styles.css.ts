import { style } from '@vanilla-extract/css'
import { vars } from '@/theme.css'

export const recSection = style({
  marginTop: 36,
  '@media': {
    'screen and (max-width: 639px)': {
      marginTop: 28,
    },
  },
})

export const recChips = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 10,
  '@media': {
    'screen and (max-width: 639px)': {
      gap: 8,
    },
  },
})

// Chip-enlace: pastilla verde que se rellena al pasar por encima (indica que
// es navegable).
export const recChipLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  height: 38,
  padding: '0 16px',
  borderRadius: 999,
  border: `1px solid ${vars.color.primary.dark}`,
  color: vars.color.primary.dark,
  fontSize: 14,
  fontWeight: 600,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  transition: 'background .15s, color .15s',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.primary.dark,
      color: vars.color.white,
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
