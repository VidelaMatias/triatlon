/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './node_modules/tw-elements/dist/js/**/*.js',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './public/**/*.{js,ts,jsx,tsx}',
  ],
  // Avoid "sticky" hover styles after tapping on touch devices.
  future: {
    hoverOnlyWhenSupported: true,
  },

  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
          'initialParallax': 'url("../public/background.JPG")',
          'parallaxSwim': 'url("../public/background1.JPG")',
          'parallaxBike': 'url("../public/background2.JPG")',
          'parallaxRun': 'url("../public/background3.JPG")'
      },
      colors: { 
        bgprimary: 'var(--background-primary)',
        bgsecondary: 'var(--background-secondary)',
        bgYellow: 'var(--background-yellow)',
        textPrimary:'var(--text-primary)',
        textSecondary:'var(--text-secondary)',
        textAlternative:'var(--text-alternative)',
        buttonHover: 'var(--hover-primary)',
        buttonDisabled:'var(--background-disabled)',
        textHover: 'var(--background-yellow)',
      }
    },
    screens: {
      sm: '640px',
      // => @media (min-width: 640px) { ... }

      md: '768px',
      // => @media (min-width: 768px) { ... }

      lg: '1024px',
      // => @media (min-width: 1024px) { ... }

      xl: '1280px',
      // => @media (min-width: 1280px) { ... }

      '2xl': '1536px',
      // => @media (min-width: 1536px) { ... }
    },
  },
  plugins: [],
}
