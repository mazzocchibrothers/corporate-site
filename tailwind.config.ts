import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

// The tablet range, defined once (DESIGN.md §3.1). Portrait: 768–1100px wide.
// Landscape: up to 1366px, but only on a touch screen at least 600px tall —
// width alone cannot tell an iPad Pro in landscape from a 1366px laptop, whose
// layout must not change, and the height keeps landscape phones out.
export const TABLET_MEDIA =
  '(min-width: 768px) and (max-width: 1100px) and (orientation: portrait), ' +
  '(min-width: 768px) and (max-width: 1366px) and (min-height: 600px) and (orientation: landscape) and (hover: none) and (pointer: coarse)';

const config: Config = {
  darkMode: ['class'],
  content: [
    // app/ is not optional: Tailwind only emits a class it has seen in a
    // scanned file, so a page moved to app/[locale]/ without this glob keeps
    // compiling and loses every utility it uses. Nothing warns — the page just
    // renders unstyled. Found before the move (#135), not during it (#137).
    './app/**/*.{js,jsx,ts,tsx}',
    './pages/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './i18n/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Geist Mono', 'monospace'],
        display: ['Mona Sans', 'sans-serif'],
        manrope: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    // `tablet:`. Tailwind emits plugin variants before the screen variants, so
    // on order alone `lg:px-12` would beat `tablet:px-8`. `:root &` adds one
    // class of specificity, so a `tablet:` utility wins over `md:`/`lg:`/`xl:`
    // whatever the order (a custom screen would also work, but it would switch
    // off the `max-*` variants the site uses).
    plugin(({ addVariant }) => addVariant('tablet', `@media ${TABLET_MEDIA} { :root & }`)),
  ],
};

export default config;
