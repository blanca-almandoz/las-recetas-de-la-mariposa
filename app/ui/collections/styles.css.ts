import { vars } from '@/theme.css'
import { style } from '@vanilla-extract/css'

// Bloque "También en" en el detalle de la receta. La separación con el resto
// la marca el `gap` del contenedor (leftColumn en desktop, recipeWrapperMobile
// en móvil), así que aquí no añadimos margen propio para no romper el ritmo.
export const tagsWrap = style({})

export const tagsLabel = style({
  margin: '0 0 8px',
  fontSize: 12,
  fontWeight: 600,
  letterSpacing: '0.02em',
  textTransform: 'uppercase',
  color: vars.color.primary.dark,
})

export const tagsRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 8,
})

// Pastilla con borde verde que enlaza a la página de la colección. Al pasar el
// ratón se rellena de verde (mismo gesto que los chips del home).
export const tagPill = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  height: 32,
  padding: '0 13px',
  borderRadius: 999,
  border: `1px solid ${vars.color.primary.dark}`,
  backgroundColor: vars.color.white,
  color: vars.color.primary.dark,
  fontSize: 13,
  fontWeight: 600,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  transition: 'background-color 0.15s ease, color 0.15s ease',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.primary.dark,
      color: vars.color.white,
    },
  },
  '@media': {
    'screen and (max-width: 639px)': {
      height: 30,
      padding: '0 11px',
      fontSize: 12,
    },
  },
})
