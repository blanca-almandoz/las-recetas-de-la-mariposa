import { vars } from '@/theme.css'
import { style } from '@vanilla-extract/css'

// Panel con fondo propio para diferenciar "Ir al supermercado" del resto del
// home (que es todo blanco). Las cards y los dibujos se mantienen; aquí solo
// cambia el fondo que los envuelve.
export const sectionsPanel = style({
  backgroundColor: vars.color.primary.light,
  borderRadius: 16,
  padding: '24px 26px 20px',
  boxShadow: '0 10px 30px -22px rgba(41, 45, 68, .35)',
  '@media': {
    'screen and (max-width: 639px)': {
      borderRadius: 14,
      padding: '20px 16px 16px',
    },
  },
})

export const sectionsContainer = style({
  display: 'flex',
  gap: 16,
  paddingTop: 4,
  paddingBottom: 8,
  '@media': {
    'screen and (max-width: 887px)': {
      overflowX: 'auto',
      WebkitOverflowScrolling: 'touch',
      gap: 12,
    },
  },
})

export const sectionItem = style({
  // Crecen por igual para repartirse todo el ancho del panel.
  flex: '1 1 0',
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 8,
  padding: '16px 10px 14px',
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
  '@media': {
    // En móvil no estiramos: ancho fijo y scroll horizontal.
    'screen and (max-width: 887px)': {
      flex: '0 0 auto',
      width: 104,
    },
  },
})

export const sectionIlustration = style({
  // Caja ancha y baja: con object-fit contain, la ALTURA es el límite para
  // todos los dibujos (son apaisados), así que todos salen a la misma altura
  // (58px) y se ven del mismo tamaño pese a tener proporciones distintas.
  position: 'relative',
  width: 112,
  height: 58,
})

export const sectionTitle = style({
  fontSize: 14,
  fontWeight: 600,
  color: vars.color.body,
  textAlign: 'center',
  lineHeight: 1.15,
})
