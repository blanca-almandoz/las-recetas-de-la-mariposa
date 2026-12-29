import { style } from '@vanilla-extract/css'
import { vars } from '@/theme.css'

// Barra de filtros de una categoría. En desktop va en una fila; en móvil los
// grupos y chips hacen wrap para que nunca se corten.
export const filterBar = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 16,
  marginBottom: 20,
  '@media': {
    'screen and (max-width: 639px)': {
      gap: 10,
      marginBottom: 16,
    },
  },
})

export const filterGroup = style({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: 8,
})

export const filterLabel = style({
  fontSize: 13,
  fontWeight: 600,
  color: vars.color.primary.dark,
  marginRight: 2,
})

export const chip = style({
  display: 'inline-flex',
  alignItems: 'center',
  height: 36,
  padding: '0 14px',
  borderRadius: 999,
  border: `1px solid ${vars.color.primary.dark}`,
  backgroundColor: 'transparent',
  color: vars.color.primary.dark,
  fontSize: 14,
  fontWeight: 600,
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  transition: 'background .15s, color .15s',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.primary.soft,
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.primary.dark}`,
      outlineOffset: 2,
    },
  },
})

export const chipActive = style({
  backgroundColor: vars.color.primary.dark,
  color: vars.color.white,
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.primary.dark,
    },
  },
})

export const emptyState = style({
  color: vars.color.utility[500],
  fontSize: 15,
  padding: '24px 8px',
})
