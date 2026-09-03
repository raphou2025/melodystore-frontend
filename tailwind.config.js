// /** @type {import('tailwindcss').Config} */
// export default {
//   darkMode: "class",
//   content: [
//     "./index.html", 
//     "./src/**/*.{js,ts,jsx,tsx}"
//   ],
//   theme: {
//     extend: {
//       colors: {
//         primary: "#6C3CE1",
//         secondary: "#FF6B6B",
//         dark: "#1A1A2E",
//         light: "#F8F9FA",
//       },
//       fontFamily: {
//         display: ["Playfair Display", "serif"],
//         sans: ["Inter", "sans-serif"],
//       },
//       // backgroundColor: {
//       //   "dark-bg": "#12121a",
//       //   "dark-card": "#1a1a2e",
//       //   "dark-hover": "#2a2a3e",
//       // },
//     },
//   },
//   plugins: [],
// };


/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6C3CE1',
        secondary: '#FF6B6B',
        dark: '#1A1A2E',
        light: '#F8F9FA',
        'dark-bg': '#12121a',
        'dark-card': '#1a1a2e',
        'dark-hover': '#2a2a3e',
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}