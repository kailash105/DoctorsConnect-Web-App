/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          900: '#0f172a', // Deep Medical Navy
          800: '#1e293b',
          600: '#2563eb', // Primary Accent
          500: '#3b82f6',
        },
        accent: {
          teal: '#0d9488',
          'teal-light': '#2dd4bf',
          coral: '#f43f5e',
        },
        bg: {
          body: '#f8fafc',
          surface: 'rgba(255, 255, 255, 0.85)',
          'surface-hover': 'rgba(255, 255, 255, 0.95)',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      boxShadow: {
        'glow': '0 8px 32px rgba(37, 99, 235, 0.2)',
        'glass': '0 4px 30px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}
