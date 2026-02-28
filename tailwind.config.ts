import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        player: '0 12px 30px rgba(0, 0, 0, 0.2)'
      }
    }
  },
  plugins: []
} satisfies Config;
