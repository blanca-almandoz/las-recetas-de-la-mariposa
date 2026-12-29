import { vars } from '@/theme.css'
import { style } from '@vanilla-extract/css'

export const recipeWrapper = style({
  display: 'grid',
  gridTemplateColumns: '3fr 4fr',
  gap: 40,
  width: '100%',
  paddingBottom: 24,
  marginTop: 16,
  '@media': {
    'screen and (max-width: 768px)': {
      display: 'none',
    },
  },
})

export const recipeWrapperMobile = style({
  display: 'flex',
  flexDirection: 'column',
  paddingBottom: 24,
  marginTop: 16,
  gap: 24,
  '@media': {
    'screen and (max-width: 767px)': {
      // Con el padding de 64 px del wrapper global, esto deja ~8 px entre la barra y "Atrás".
      marginTop: -44,
      // Separación más ajustada entre secciones (texto ↔ foto ↔ ingredientes) en móvil.
      gap: 14,
    },
    // En móvil el wrapper global tiene 24 px de padding superior: 24 - 16 = 8 px.
    'screen and (max-width: 639px)': {
      marginTop: -16,
    },
    'screen and (min-width: 768px)': {
      display: 'none',
    },
  },
})

export const leftColumn = style({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  gap: 24,
})
export const rightColumn = style({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  gap: 24,
})

export const recipeTitle = style({
  fontSize: 30,
  fontWeight: 700,
  color: vars.color.body,
  letterSpacing: 1.5,
  lineHeight: 1.1,
  '@media': {
    'screen and (max-width: 887px)': {
      fontSize: 22,
    },
  },
})

export const recipeContentContainer = style({
  display: 'flex',
  justifyContent: 'space-between',
  gap: 8,
  '@media': {
    'screen and (max-width: 639px)': {
      flexDirection: 'column-reverse',
      marginBottom: 0,
    },
  },
})

export const recipeContentText = style({
  flexBasis: '50%',
  paddingRight: 8,
  '@media': {
    'screen and (max-width: 639px)': {
      paddingRight: 0,
    },
  },
})

export const recipeContentImage = style({
  height: 349,
  '@media': {
    'screen and (max-width: 639px)': {
      width: '100%',
      height: 229,
    },
  },
})

export const recipeWrapperImage = style({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
})

export const recipeCommentImage = style({
  fontSize: 14,
  fontStyle: 'italic',
  color: vars.color.utility[500],
  marginTop: 8,
  '@media': {
    'screen and (max-width: 887px)': {
      paddingLeft: 8,
      paddingRight: 8,
    },
  },
})

export const recipeImage = style({
  width: '100%',
  height: '100%',
  borderRadius: 14,
  objectFit: 'cover',
  '@media': {
    'screen and (max-width: 887px)': {
      borderRadius: 0,
    },
  },
})

/* ---- Listas de ingredientes y pasos ---- */
export const listGroups = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 24,
})

export const groupTitle = style({
  fontSize: 14,
  fontWeight: 700,
  letterSpacing: 1,
  textTransform: 'uppercase',
  color: vars.color.primary.dark,
  margin: '0 0 12px',
  paddingBottom: 7,
  borderBottom: `1px solid ${vars.color.utility[200]}`,
})

export const bulletList = style({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: 9,
})

export const bulletItem = style({
  position: 'relative',
  paddingLeft: 20,
  fontSize: 16,
  lineHeight: 1.5,
  color: vars.color.body,
  selectors: {
    '&::before': {
      content: '""',
      position: 'absolute',
      left: 2,
      top: 8,
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: vars.color.primary.dark,
    },
  },
})

export const stepList = style({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
})

export const stepItem = style({
  display: 'flex',
  gap: 12,
  alignItems: 'flex-start',
  fontSize: 16,
  lineHeight: 1.55,
  color: vars.color.body,
})

export const stepNum = style({
  flex: '0 0 auto',
  width: 26,
  height: 26,
  borderRadius: '50%',
  background: vars.color.primary.light,
  color: vars.color.primary.dark,
  fontWeight: 700,
  fontSize: 14,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 1,
})

export const listedSteps = style({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: 8,
  marginRight: 16,
  '@media': {
    'screen and (max-width: 887px)': {
      marginLeft: 8,
      marginRight: 8,
    },
  },
})

/* ---- Línea de metadatos (tiempo · raciones · dificultad · autor) ---- */
export const infoRow = style({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: 14,
  marginTop: 12,
  marginBottom: 4,
  // Ocultar la barra de scroll que aparece en móvil cuando la línea no cabe entera.
  scrollbarWidth: 'none',
  selectors: {
    '&::-webkit-scrollbar': {
      display: 'none',
    },
  },
  '@media': {
    // En móvil nunca se parte en dos líneas: una sola fila, y si no cabe se puede
    // desplazar en horizontal en lugar de saltar de línea.
    'screen and (max-width: 887px)': {
      flexWrap: 'nowrap',
      overflowX: 'auto',
      gap: 9,
    },
  },
})

export const infoItem = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  fontSize: 15,
  fontWeight: 500,
  color: vars.color.body,
  whiteSpace: 'nowrap',
  flex: '0 0 auto',
  '@media': {
    'screen and (max-width: 887px)': {
      fontSize: 13.5,
      gap: 6,
    },
  },
})

export const infoDivider = style({
  flex: '0 0 auto',
  width: 1,
  height: 18,
  backgroundColor: vars.color.utility[300],
})
