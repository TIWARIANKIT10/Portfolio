/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"],
 theme: {
    extend: {
      fontFamily: {
        'comic': ['Comic Neue', 'cursive', 'system-ui'],
      },
      backgroundSize: {
        'size-200': '200% 200%',
      },
      animation: {
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}

