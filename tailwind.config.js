/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F172A',      // primary text
        slate: {
          650: '#4B5567',
        },
        accent: {
          DEFAULT: '#4338CA', // indigo-700, main accent
          light: '#6366F1',   // indigo-500, hover/secondary
          soft: '#EEF0FD',    // very light indigo, backgrounds/badges
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        content: '1080px',
      },
    },
  },
  plugins: [],
}
