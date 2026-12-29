import { style } from '@vanilla-extract/css'
import { vars } from '@/theme.css'

export const headerOuter = style({
  maxWidth: 1400,
  margin: '64px auto 64px',
  paddingLeft: 50,
  paddingRight: 50,
  '@media': {
    'screen and (max-width: 887px)': {
      display: 'none',
    },
  },
})

export const header = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(12, 1fr)',
  borderRadius: 24,
  overflow: 'hidden',
  minHeight: 460,
  backgroundColor: vars.color.white,
  border: `1px solid ${vars.color.utility[200]}`,
  boxShadow: '0 18px 40px -28px rgba(41, 45, 68, .5)',
})

export const headerImage = style({
  gridColumn: 'span 7',
  position: 'relative',
  height: '100%',
})

export const headerText = style({
  gridColumn: 'span 5',
  backgroundColor: vars.color.white,
  padding: '56px 52px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  fontSize: 16,
  lineHeight: 1.8,
  color: vars.color.body,
})

// Titular "Nuestra historia" con la barrita verde de acento.
export const introHeading = style({
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  marginBottom: 18,
  fontSize: 13,
  fontWeight: 700,
  letterSpacing: 1,
  textTransform: 'uppercase',
  color: vars.color.primary.dark,
  '::before': {
    content: '""',
    width: 24,
    height: 3,
    borderRadius: 2,
    backgroundColor: vars.color.primary.dark,
  },
})

// "¡A disfrutar!" destacado en verde.
export const introOutro = style({
  fontWeight: 700,
  color: vars.color.primary.dark,
})

export const headerMobile = style({
  marginTop: 40,
  marginBottom: 40,
  '@media': {
    'screen and (min-width: 887px)': {
      display: 'none',
    },
  },
})

export const contentMobile = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 20,
  backgroundColor: vars.color.white,
  border: `1px solid ${vars.color.utility[200]}`,
  boxShadow: '0 16px 36px -26px rgba(41, 45, 68, .5)',
  borderRadius: 20,
  padding: 24,
})

export const mobileImage = style({
  borderRadius: 16,
  overflow: 'hidden',
  lineHeight: 0,
})

export const mobileText = style({
  fontSize: 16,
  lineHeight: 1.75,
  color: vars.color.body,
})
