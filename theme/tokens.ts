export const palette = {
  // Brand
  indigo: '#3D74D9',
  indigoDeep: '#2A5BB8',
  indigoBright: '#5189E8',
  indigoSoft: '#D9E5F7',
  indigoVeil: '#1E3568',

  // Light neutrals
  snow: '#EBF2FB',
  cloud: '#FFFFFF',
  slate: '#1E2D4A',
  slateSoft: '#5A6B85',
  slateMute: '#92A0BA',
  hairline: '#DCE3F0',

  // Dark neutrals
  midnight: '#0B1226',
  night: '#16213D',
  slateMist: '#B7C2D9',
  slateFog: '#7C8AA6',
  dusk: '#243054',

  // Accents
  coral: '#F26A75',
  coralGlow: '#FF8A93',
  mintFresh: '#6FE0B5',
  mintGlow: '#8FE8C7',
} as const;

export type Scheme = 'light' | 'dark';

export type SchemeTokens = {
  bg: string;
  surface: string;
  text: string;
  textSoft: string;
  textMute: string;
  border: string;
  primary: string;
  primaryPressed: string;
  primarySoft: string;
  warn: string;
  good: string;
};

export const lightTokens: SchemeTokens = {
  bg: palette.snow,
  surface: palette.cloud,
  text: palette.slate,
  textSoft: palette.slateSoft,
  textMute: palette.slateMute,
  border: palette.hairline,
  primary: palette.indigo,
  primaryPressed: palette.indigoDeep,
  primarySoft: palette.indigoSoft,
  warn: palette.coral,
  good: palette.mintFresh,
};

export const darkTokens: SchemeTokens = {
  bg: palette.midnight,
  surface: palette.night,
  text: palette.snow,
  textSoft: palette.slateMist,
  textMute: palette.slateFog,
  border: palette.dusk,
  primary: palette.indigoBright,
  primaryPressed: palette.indigo,
  primarySoft: palette.indigoVeil,
  warn: palette.coralGlow,
  good: palette.mintGlow,
};

export const tokensFor = (scheme: Scheme): SchemeTokens =>
  scheme === 'dark' ? darkTokens : lightTokens;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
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
    shadowColor: palette.indigo,
    shadowOpacity: 0.3,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },
} as const;
