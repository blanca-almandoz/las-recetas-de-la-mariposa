import { style } from '@vanilla-extract/css'
import { vars } from '@/theme.css'

// Barra de filtros de una categoría. En desktop va en una fila; en móvil los
// grupos y chips hacen wrap para que nunca se corten.
export const filterBar = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 10,
  marginBottom: 14,
  '@media': {
    'screen and (max-width: 639px)': {
      gap: 8,
      marginBottom: 10,
    },
  },
})

// Contador de resultados. Va dentro de pageWidth (ancho de la página), así que
// queda alineado a la izquierda con el contenido como el resto.
export const countLine = style({
  color: vars.color.utility[500],
  fontSize: 14,
  fontWeight: 500,
})

// Acción discreta para resetear; solo se muestra cuando hay algún filtro activo.
export const resetButton = style({
  border: 'none',
  background: 'transparent',
  color: vars.color.primary.dark,
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
  padding: '4px 8px',
  borderRadius: 8,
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

// Las cards van dentro de TopLevelWrapper, que tiene paddingTop: 64 (pensado
// para cuando es lo primero de la página). Aquí ya tenemos los filtros encima,
// así que recuperamos parte de ese espacio para que no quede un hueco enorme.
export const resultsSlot = style({
  marginTop: -44,
  '@media': {
    'screen and (max-width: 639px)': {
      marginTop: -8,
    },
  },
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
  '@media': {
    'screen and (max-width: 639px)': {
      height: 30,
      padding: '0 11px',
      fontSize: 13,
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

// Va dentro de pageWidth, así que se alinea al ancho de la página como el resto.
export const emptyState = style({
  padding: '24px 0',
  color: vars.color.utility[500],
  fontSize: 15,
  '@media': {
    'screen and (max-width: 639px)': {
      padding: '16px 0',
    },
  },
})
