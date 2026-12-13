/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          950: 'rgb(var(--c-forest-950) / <alpha-value>)',
          900: 'rgb(var(--c-forest-900) / <alpha-value>)',
          800: 'rgb(var(--c-forest-800) / <alpha-value>)',
          700: 'rgb(var(--c-forest-700) / <alpha-value>)',
          600: 'rgb(var(--c-forest-600) / <alpha-value>)',
        },
        cream: {
          DEFAULT: 'rgb(var(--c-cream) / <alpha-value>)',
          soft: 'rgb(var(--c-cream-soft) / <alpha-value>)',
          dim: 'rgb(var(--c-cream-dim) / <alpha-value>)',
        },
        amber: {
          brand: 'rgb(var(--c-amber) / <alpha-value>)',
        },
        terracotta: {
          DEFAULT: 'rgb(var(--c-terra) / <alpha-value>)',
          deep: 'rgb(var(--c-terra-deep) / <alpha-value>)',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        tamil: ['"Noto Sans Tamil"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
