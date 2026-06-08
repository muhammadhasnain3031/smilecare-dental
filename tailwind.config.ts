import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#0057A8', dark: '#003d7a', light: '#E8F2FF' },
        accent: { DEFAULT: '#00B8A9', light: '#E0F8F6' },
        gold: '#E8A020',
        coral: '#FF6B6B',
        neutral: { dark: '#0A0F1E', mid: '#4B5675', light: '#F4F7FF' },
        danger: '#E53E3E',
        success: '#38A169',
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", 'Georgia', 'serif'],
        sans: ["'Plus Jakarta Sans'", 'system-ui', 'sans-serif'],
        mono: ["'Space Mono'", 'monospace'],
      },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(24px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        pulseDot: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.3' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        shimmer: { '0%': { backgroundPosition: '-200% center' }, '100%': { backgroundPosition: '200% center' } },
      },
      animation: {
        'fade-up': 'fade-up 0.8s ease-out forwards',
        'pulse-dot': 'pulseDot 1.5s ease-in-out infinite',
        marquee: 'marquee 25s linear infinite',
        float: 'float 4s ease-in-out infinite',
        'float-delay': 'float 4s ease-in-out 1.5s infinite',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
export default config;
