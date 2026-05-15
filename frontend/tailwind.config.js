export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3b82f6', // blue-500
          dark: '#2563eb',    // blue-600
          light: '#eff6ff',   // blue-50
        },
        secondary: '#0f172a', // slate-900
        background: '#f8fafc',// slate-50
      }
    },
  },
  plugins: [],
}
