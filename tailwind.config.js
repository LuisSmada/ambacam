/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Important pour que Tailwind scanne tes fichiers React
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs officielles du drapeau
        'cam-green': '#007A5E',
        'cam-red': '#CE1126',
        'cam-yellow': '#FCD116',
        // Nuances pour les arrière-plans et textes
        'slate-850': '#151e2e', 
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}