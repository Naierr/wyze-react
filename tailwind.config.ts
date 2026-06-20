import type { Config } from 'tailwindcss';

/**
 * Desktop-first breakpoints (Naier mental model): unprefixed styles target the
 * desktop two-column layout; each breakpoint below OVERRIDES going down, authored
 * as `max-width` queries. So `md:` applies to tablet AND phone, `sm:` to phone
 * only (overriding `md:`). Mirrors `@screen md { ... }` cascading in SCSS.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    screens: {
      xl: { max: '1280px' },
      lg: { max: '1024px' },
      md: { max: '768px' },
      sm: { max: '640px' },
    },
    extend: {
      colors: {
        purple: {
          DEFAULT: 'var(--color-wyze-purple)',
          soft: 'var(--color-wyze-purple-soft)',
        },
        ink: 'var(--color-ink)',
        title: 'var(--color-title)',
        muted: 'var(--color-muted)',
        panel: 'var(--color-panel-bg)',
        price: {
          compare: 'var(--color-price-compare)',
          active: 'var(--color-price-active)',
        },
        accent: 'var(--color-accent-green)',
      },
      fontFamily: {
        sans: ['var(--font-gilroy)', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        chip: 'var(--radius-chip)',
        card: 'var(--radius-card)',
        pill: '9999px',
      },
    },
  },
  plugins: [],
};

export default config;
