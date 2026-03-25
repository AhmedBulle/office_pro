/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './resources/**/*.blade.php',
    './resources/**/*.tsx',
    './resources/**/*.jsx',
    './resources/**/*.ts',
    './resources/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#447794',
        steel: '#2D5B75',
        navy: '#123249',
        midnight: '#061222',
           border: '#2D5B75',
        background: '#061222',
        foreground: '#ffffff',
        card: '#123249',
        'card-foreground': '#ffffff',
        muted: '#2D5B75',
        'muted-foreground': '#9ca3af',
        secondary: '#2D5B75',
      },
        fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};