import { vars } from '@/theme.css'
import { style } from '@vanilla-extract/css'

export const recipeWrapper = style({
  display: 'grid',
  gridTemplateColumns: '3fr 4fr',
  gap: 40,
  width: '100%',
  paddingBottom: 24,
  // Solo desktop (oculto en móvil): recorta parte de los 64 px del wrapper global.
  marginTop: -16,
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
      // Anula el paddingTop (64 px) del wrapper global: la foto queda pegada al header.
      marginTop: -64,
      // Separación más ajustada entre secciones (texto ↔ foto ↔ ingredientes) en móvil.
      gap: 14,
      // Sin espacio sobrante entre "También en" y el footer.
      paddingBottom: 0,
    },
    // En móvil el wrapper global tiene 24 px de padding superior: -24 lo anula para
    // que la foto quede pegada al header (sin franja blanca encima).
    'screen and (max-width: 639px)': {
      marginTop: -24,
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

export const recipeContentImage = style({
  height: 349,
  '@media': {
    // Desktop: foto en 4:3 (más cuadrada, sin recortar lo importante), ocupando
    // toda la columna.
    'screen and (min-width: 768px)': {
      width: '100%',
      height: 'auto',
      aspectRatio: '4 / 3',
    },
    'screen and (max-width: 639px)': {
      width: '100%',
      height: 320,
    },
  },
})

// Móvil: el fondo de la página ya es gris muy claro (utility[100] = #FAFAFA), así
// que "lo clarito" lo da el propio fondo. Los ingredientes y los pasos van sobre
// una banda BLANCA a sangre (como la foto), con un divider arriba y otro abajo.
// La cabecera y "También en" se quedan sobre el fondo de la página, sin banda, por
// lo que no queda ningún rectángulo gris entre "También en" y el footer.
export const mobileWhiteBand = style({
  backgroundColor: vars.color.white,
  borderTop: `1px solid ${vars.color.utility[200]}`,
  borderBottom: `1px solid ${vars.color.utility[200]}`,
  paddingTop: 24,
  paddingBottom: 28,
  paddingLeft: 24,
  paddingRight: 24,
  display: 'flex',
  flexDirection: 'column',
  // Separación algo mayor entre la sección de ingredientes y la de preparación.
  gap: 36,
})

// Cabecera móvil (nombre + datos + comensales) apilada con separación uniforme.
export const mobileHeaderStack = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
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
  '@media': {
    // En móvil, los títulos de "Ingredientes" y "Preparación" sin margen ni
    // padding (el título va pegado a su lista).
    'screen and (max-width: 767px)': {
      margin: 0,
      paddingBottom: 0,
    },
  },
})

// Móvil: cabeceras de sección vacías ("Ingredientes", "Preparación") con un poco
// de aire por debajo, antes del primer subgrupo.
export const groupHeaderGap = style({
  '@media': {
    'screen and (max-width: 767px)': {
      marginBottom: 4,
    },
  },
})

export const bulletList = style({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: 9,
  '@media': {
    // En móvil, 8px entre el título del grupo y su lista.
    'screen and (max-width: 767px)': {
      marginTop: 8,
    },
  },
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

// Enlace de un ingrediente que es, a su vez, otra receta (p. ej. "bechamel").
export const ingredientLink = style({
  color: vars.color.primary.dark,
  fontWeight: 600,
  textDecoration: 'underline',
  textUnderlineOffset: 2,
  textDecorationColor: vars.color.primary.light,
  transition: 'color .15s, text-decoration-color .15s',
  selectors: {
    '&:hover': {
      color: vars.color.body,
      textDecorationColor: vars.color.primary.dark,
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
  '@media': {
    // En móvil, 8px entre el título del grupo y su lista.
    'screen and (max-width: 767px)': {
      marginTop: 8,
    },
  },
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
  background: vars.color.primary.soft,
  color: vars.color.primary.dark,
  fontWeight: 700,
  fontSize: 14,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 1,
})

/* ---- Línea de metadatos (tiempo · raciones · dificultad · autor) ---- */
export const infoRow = style({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: 14,
  marginTop: 12,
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
    // En la cabecera móvil el espaciado lo marca el `gap` de la banda, así que la
    // línea de datos no añade margen propio.
    'screen and (max-width: 767px)': {
      marginTop: 0,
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
