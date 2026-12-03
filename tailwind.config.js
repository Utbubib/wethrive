// Merged from the inline Tailwind configs of the 11 picked Stitch screens (they share every token
// except font families, which are switched per screen through the --f-display / --f-headline variables).
const jakarta = ['Plus Jakarta Sans', 'system-ui', 'sans-serif'];
module.exports = {
  content: ['./app/index.html', './app/js/*.js'],
  darkMode: 'class',
  // Hover styles only where there is a mouse: on a touch screen they would stick after a tap.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        'surface-variant': '#e4e2dd', 'surface-bright': '#fbf9f3', primary: '#20034e', 'primary-fixed': '#eaddff',
        'on-secondary-fixed': '#390b00', 'on-secondary-container': '#722204', 'tertiary-fixed-dim': '#d1bef2',
        'on-error': '#ffffff', 'on-tertiary-fixed-variant': '#4e3f6b', outline: '#7a7581',
        'surface-container-low': '#f5f3ed', 'surface-container-lowest': '#ffffff', 'inverse-primary': '#d2bcff',
        background: '#fbf9f3', 'on-secondary-fixed-variant': '#7e2b0d', 'on-primary-fixed-variant': '#503a7f',
        'on-tertiary': '#ffffff', 'on-background': '#1b1c18', 'on-tertiary-fixed': '#22133c', 'tertiary-fixed': '#ebdcff',
        tertiary: '#1f0f39', 'on-surface-variant': '#494550', 'surface-dim': '#dcdad4', secondary: '#9e4222',
        'surface-container': '#f0eee8', 'primary-fixed-dim': '#d2bcff', 'primary-container': '#351e63',
        'on-surface': '#1b1c18', 'on-primary-container': '#9f88d3', 'on-primary': '#ffffff',
        'secondary-container': '#fb8963', 'secondary-fixed-dim': '#ffb59d', 'secondary-fixed': '#ffdbd0',
        'on-secondary': '#ffffff', error: '#ba1a1a', 'tertiary-container': '#34254f', 'on-primary-fixed': '#230851',
        'inverse-surface': '#30312d', 'surface-container-high': '#eae8e2', 'on-tertiary-container': '#9e8cbd',
        'surface-container-highest': '#e4e2dd', 'surface-tint': '#685299', 'on-error-container': '#93000a',
        'error-container': '#ffdad6', 'inverse-on-surface': '#f3f1eb', 'outline-variant': '#cbc4d1', surface: '#fbf9f3',
      },
      borderRadius: { DEFAULT: '0.25rem', lg: '0.5rem', xl: '0.75rem', full: '9999px' },
      spacing: {
        gutter: '1.5rem', 'space-md': '1.25rem', margin: '2.5rem', 'space-xs': '0.375rem',
        'space-xl': '3rem', 'space-sm': '0.75rem', 'space-lg': '2rem',
      },
      fontFamily: {
        'display-lg': ['var(--f-display)'], 'display-sm': ['var(--f-display)'],
        'headline-lg': ['var(--f-headline)'], 'headline-md': ['var(--f-headline)'], 'headline-sm': ['var(--f-headline)'],
        'body-lg': jakarta, 'body-md': jakarta, 'body-sm': jakarta,
        'label-lg': jakarta, 'label-md': jakarta, 'label-sm': jakarta,
        serif: ['Fraunces', 'Georgia', 'serif'], editorial: ['Fraunces', 'serif'], handwriting: ['Caveat', 'cursive'],
      },
      fontSize: {
        'display-lg': ['44px', { lineHeight: '54px', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-sm': ['36px', { lineHeight: '44px', letterSpacing: '-0.025em', fontWeight: '700' }],
        'headline-lg': ['30px', { lineHeight: '38px', letterSpacing: '-0.02em', fontWeight: '600' }],
        'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '-0.015em', fontWeight: '600' }],
        'headline-sm': ['20px', { lineHeight: '28px', letterSpacing: '-0.01em', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '-0.005em', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '26px', letterSpacing: '0em', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '22px', letterSpacing: '0.005em', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.01em', fontWeight: '600' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.02em', fontWeight: '600' }],
        'label-sm': ['11px', { lineHeight: '14px', letterSpacing: '0.03em', fontWeight: '600' }],
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/container-queries')],
};
