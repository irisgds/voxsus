/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        voxsus: {
          primary: '#0066cc',
          secondary: '#00a86b',
          dark: '#0a0a0a',
          light: '#f5f5f5',
          contrast: '#ffffff',
        }
      }
    },
  },
  plugins: [],
}