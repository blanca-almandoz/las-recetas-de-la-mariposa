import { vars } from '@/theme.css'
import { style } from '@vanilla-extract/css'

export const portionsControl = style({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: 12,
  alignSelf: 'flex-start',
})

export const portionsLabel = style({
  fontSize: 13,
  fontWeight: 600,
  letterSpacing: '.02em',
  color: vars.color.primary.dark,
})

export const optionGroup = style({
  display: 'flex',
  gap: 8,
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
      color: vars.color.primary.light,
    },
    '&[aria-checked="true"]': {
      backgroundColor: vars.color.primary.dark,
      color: vars.color.primary.light,
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.primary.dark}`,
      outlineOffset: 2,
    },
  },
})
