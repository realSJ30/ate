export const colors = {
  indigo: '#3D74D9',
  indigoDeep: '#2A5BB8',
  indigoSoft: '#D9E5F7',
  snow: '#EBF2FB',
  cloud: '#FFFFFF',
  slate: '#1E2D4A',
  slateSoft: '#5A6B85',
  slateMute: '#92A0BA',
  hairline: '#DCE3F0',
  coral: '#F26A75',
  mintFresh: '#6FE0B5',

  // Legacy — do not use in new screens
  cream: '#FFF7ED',
  oat: '#F8E8D0',
  peach: '#FFB199',
  berry: '#C65373',
  sage: '#86A788',
  mint: '#CDE8D5',
  cocoa: '#3F2E2E',
  ink: '#221B1B',
  muted: '#7C6B64',
  white: '#FFFFFF',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
} as const;

export const radii = {
  sm: 8,
  md: 14,
  lg: 20,
  cozy: 20,
  scoop: 40,
  pill: 9999,
} as const;

export const shadows = {
  card: {
    shadowColor: '#0F1229',
    shadowOpacity: 0.06,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  fab: {
    shadowColor: '#3D74D9',
    shadowOpacity: 0.3,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },
} as const;
