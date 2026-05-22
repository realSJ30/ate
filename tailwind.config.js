/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        // Brand — sky blue, used identically in both modes for surfaces/CTA
        indigo: {
          DEFAULT: '#3D74D9',
          deep: '#2A5BB8',
          bright: '#5189E8',
          soft: '#D9E5F7',
          veil: '#1E3568',
        },

        // Light-mode neutrals
        snow: '#EBF2FB',
        cloud: '#FFFFFF',
        slate: {
          DEFAULT: '#1E2D4A',
          soft: '#5A6B85',
          mute: '#92A0BA',
        },
        hairline: '#DCE3F0',

        // Dark-mode neutrals
        midnight: '#0B1226',
        night: '#16213D',
        'slate-mist': '#B7C2D9',
        'slate-fog': '#7C8AA6',
        dusk: '#243054',

        // Accents
        coral: {
          DEFAULT: '#F26A75',
          glow: '#FF8A93',
        },
        mint: {
          fresh: '#6FE0B5',
          glow: '#8FE8C7',
        },
      },
      fontFamily: {
        sans: ['Finlandica_400Regular'],
        medium: ['Finlandica_500Medium'],
        semibold: ['Finlandica_600SemiBold'],
        bold: ['Finlandica_700Bold'],
      },
      borderRadius: {
        cozy: '20px',
        scoop: '40px',
      },
      boxShadow: {
        card: '0px 4px 18px rgba(15, 18, 41, 0.06)',
        fab: '0px 8px 24px rgba(61, 116, 217, 0.30)',
      },
    },
  },
  plugins: [],
};
