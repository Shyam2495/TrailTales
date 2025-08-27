/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        trailtales: {
          primary: '#ff6b35',
          secondary: '#1a1a1a',
          dark: '#0f0f0f',
          light: '#f8f8f8',
          accent: '#ff8c42',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
