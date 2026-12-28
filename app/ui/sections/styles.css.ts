import { vars } from '@/theme.css'
import { style } from '@vanilla-extract/css'

// Panel con fondo propio para diferenciar "Ir al supermercado" del resto del
// home (que es todo blanco). Las cards y los dibujos se mantienen; aquí solo
// cambia el fondo que los envuelve.
export const sectionsPanel = style({
  background:
    'linear-gradient(135deg, #cfe0d3 0%, #e4eee6 45%, #f3f8f4 100%)',
  border: '1px solid rgba(111, 143, 114, .18)',
  borderRadius: 24,
  padding: '24px 26px 20px',
  boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, .6)',
  '@media': {
    'screen and (max-width: 639px)': {
      borderRadius: 20,
      padding: '20px 16px 16px',
    },
  },
})

export const sectionsContainer = style({
  display: 'flex',
  justifyContent: 'space-between',
  gap: 14,
  paddingTop: 4,
  paddingBottom: 8,
  '@media': {
    'screen and (max-width: 887px)': {
      justifyContent: 'flex-start',
      overflowX: 'auto',
      WebkitOverflowScrolling: 'touch',
      gap: 12,
    },
  },
})

export const sectionItem = style({
  flex: '0 0 auto',
  width: 96,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 6,
  padding: '12px 8px 10px',
  backgroundColor: vars.color.white,
  border: `1px solid ${vars.color.utility[200]}`,
  borderRadius: 16,
  boxShadow: '0 10px 26px -18px rgba(41, 45, 68, .4)',
  textDecoration: 'none',
  cursor: 'pointer',
  transition: 'transform .18s, box-shadow .18s',
  selectors: {
    '&:hover': {
      transform: 'translateY(-3px)',
      boxShadow: '0 16px 30px -18px rgba(41, 45, 68, .5)',
    },
  },
})

export const sectionIlustration = style({
  width: 62,
  height: 62,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})

export const sectionTitle = style({
  fontSize: 14,
  fontWeight: 600,
  color: vars.color.body,
  textAlign: 'center',
  lineHeight: 1.15,
})
