/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bgprimary: '#0B1220',
        bgsecondary: '#111827',
        card: '#1F2937',
        blue: '#3B82F6',
        aws: '#FF9900',
        success: '#22C55E',
        textmain: '#F8FAFC',
        textsub: '#94A3B8',
        accent: '#38BDF8',
      },
      fontFamily: {
        display: ['"JetBrains Mono"', 'monospace'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-dots': 'radial-gradient(circle, rgba(148,163,184,0.15) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-dots-size': '22px 22px',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 0px rgba(56,189,248,0.0)' },
          '50%': { boxShadow: '0 0 24px rgba(56,189,248,0.35)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        glow: 'glow 3s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
}
