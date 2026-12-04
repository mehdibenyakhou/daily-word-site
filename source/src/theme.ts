// Shared visual tokens for the Daily Word app.
export const theme = {
  cream: '#FAF6EC',
  ink: '#221F1A',
  muted: '#6B655A',
  teal: '#1F7A6B',
  tealDark: '#176154',
  white: '#FFFFFF',
  border: '#E6DFCF',
  green: '#4C8A4A',
  amber: '#C99A2E',
  amberInk: '#B5790C',
  amberBg: '#FBEBCF',
  trayBorder: '#D9D1BF',
  trayDim: '#BBB4A4',
  dimBg: '#EDE6D6',
} as const;

export type Theme = typeof theme;
