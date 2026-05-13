/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './features/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Mockup-derived palette (sky-blue + navy)
        indigo: {
          DEFAULT: '#3D74D9',
          deep: '#2A5BB8',
          soft: '#D9E5F7',
        },
        snow: '#EBF2FB',
        cloud: '#FFFFFF',
        slate: {
          DEFAULT: '#1E2D4A',
          soft: '#5A6B85',
          mute: '#92A0BA',
        },
        hairline: '#DCE3F0',
        coral: '#F26A75',
        'mint-fresh': '#6FE0B5',

        // Legacy warm palette — deprecated, kept for unmigrated screens
        cream: '#FFF7ED',
        oat: '#F8E8D0',
        peach: '#FFB199',
        berry: '#C65373',
        sage: '#86A788',
        mint: '#CDE8D5',
        cocoa: '#3F2E2E',
        ink: '#221B1B',
        muted: '#7C6B64',
      },
      fontFamily: {
        sans: ['Lato_400Regular'],
        bold: ['Lato_700Bold'],
        black: ['Lato_900Black'],
        light: ['Lato_300Light'],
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
