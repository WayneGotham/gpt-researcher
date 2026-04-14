import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ── Design System Colors ──────────────────────────────────────────
      colors: {
        'bg-void':    '#050403',
        'bg-deep':    '#0A0806',
        'bg-surface': '#130F08',
        gold: {
          '500': '#F7C948',
          '700': '#C8961A',
        },
        category: {
          retail:   '#F7C948',
          exchange: '#3ABFA8',
          whale:    '#E8823A',
          lost:     '#5C4D2F',
          unmined:  '#1E1A10',
          satoshi:  '#A78BFA',
        },
      },

      // ── Typography ────────────────────────────────────────────────────
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        data:    ['var(--font-dm-mono)', 'ui-monospace', 'monospace'],
        body:    ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },

      // ── Motion ────────────────────────────────────────────────────────
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        cinematic: '1200ms',
      },

      // ── Box shadows ───────────────────────────────────────────────────
      boxShadow: {
        'gold-glow': '0 0 40px rgba(247, 201, 72, 0.15)',
        nav:         '0 1px 0 rgba(247, 201, 72, 0.08)',
      },

      // ── Keyframes ─────────────────────────────────────────────────────
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-gold': {
          '0%, 100%': { opacity: '0.3' },
          '50%':       { opacity: '0.7' },
        },
      },
      animation: {
        'fade-up':    'fade-up 1200ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-gold': 'pulse-gold 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
