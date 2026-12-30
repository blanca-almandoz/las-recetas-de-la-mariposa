import { vars } from '@/theme.css'
import { style } from '@vanilla-extract/css'

export const portionsControl = style({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  alignSelf: 'flex-start',
  padding: '7px 8px 7px 16px',
  borderRadius: 999,
  // Verde suave: el mismo aire que el verde de marca pero menos saturado.
  backgroundColor: vars.color.primary.soft,
  '@media': {
    // En móvil la barra ocupa todo el ancho y los círculos se reparten por ella.
    'screen and (max-width: 767px)': {
      width: '100%',
      alignSelf: 'stretch',
      marginTop: 4,
    },
  },
})

export const portionsLabel = style({
  fontSize: 14,
  fontWeight: 600,
  color: vars.color.body,
})

export const optionGroup = style({
  display: 'flex',
  gap: 6,
  '@media': {
    // En móvil ocupa el espacio restante y reparte los círculos a lo ancho.
    'screen and (max-width: 767px)': {
      flex: 1,
      justifyContent: 'space-between',
      gap: 0,
    },
  },
})

export const optionButton = style({
  minWidth: 38,
  height: 34,
  padding: '0 10px',
  borderRadius: 999,
  border: `1px solid ${vars.color.primary.dark}`,
  backgroundColor: 'transparent',
  color: vars.color.primary.dark,
  fontSize: 14,
  fontWeight: 700,
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.primary.dark,
      color: vars.color.white,
    },
    '&[aria-checked="true"]': {
      backgroundColor: vars.color.primary.dark,
      color: vars.color.white,
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.primary.dark}`,
      outlineOffset: 2,
    },
  },
})
