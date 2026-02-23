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
          DEFAULT: '#0a0a0f',
        },
        accent: {
          violet: '#8b5cf6',
          cyan: '#22d3ee',
        },
        card: 'rgba(255,255,255,0.04)',
        'card-border': 'rgba(255,255,255,0.08)',
        text: {
          DEFAULT: '#f9fafb',
          muted: '#6b7280',
          secondary: '#9ca3af',
        },
      },
      boxShadow: {
        'glow-violet': '0 8px 30px rgba(139,92,246,0.16)',
        'glow-cyan': '0 8px 30px rgba(34,211,238,0.12)',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
