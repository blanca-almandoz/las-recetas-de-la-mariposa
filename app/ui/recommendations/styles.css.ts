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
  gap: 8,
  marginBottom: 16,
})

export const recChip = style({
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

export const recChipActive = style({
  backgroundColor: vars.color.primary.dark,
  color: vars.color.white,
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.primary.dark,
    },
  },
})

export const recGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
  gap: 16,
  '@media': {
    'screen and (max-width: 768px)': {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
  },
})
