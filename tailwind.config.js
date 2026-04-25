/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['var(--font-playfair)'],
        poppins: ['var(--font-poppins)'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      colors: {
        /* === Exact brand palette === */
        olive:    { DEFAULT: '#3B4D2A', light: '#4A6034', dark: '#2C3A1F' },
        forest:   { DEFAULT: '#1F2A1A', light: '#2B3A23' },
        earth:    { DEFAULT: '#6B4F2A', light: '#836238' },
        cream:    { DEFAULT: '#F5F5F0', dark: '#E8E8E0' },
        charcoal: { DEFAULT: '#1A1A1A', light: '#2E2E2E' },
        gold:     { DEFAULT: '#B89B3C', light: '#C9AE55', dark: '#9A8030' },
        /* === Shadcn tokens === */
        background: 'hsl(var(--background))',
        foreground:  'hsl(var(--foreground))',
        card: { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
        popover: { DEFAULT: 'hsl(var(--popover))', foreground: 'hsl(var(--popover-foreground))' },
        primary: { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
        secondary: { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
        muted: { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
        accent: { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
        destructive: { DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
        border: 'hsl(var(--border))',
        input:  'hsl(var(--input))',
        ring:   'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1, 59 30% 23%))',
          '2': 'hsl(var(--chart-2, 90 24% 13%))',
          '3': 'hsl(var(--chart-3, 28 43% 30%))',
          '4': 'hsl(var(--chart-4, 44 51% 47%))',
          '5': 'hsl(var(--chart-5, 60 13% 95%))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
      },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up':   { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up':   'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
  safelist: [
    'bg-olive', 'bg-olive-light', 'bg-olive-dark',
    'bg-forest', 'bg-forest-light',
    'bg-earth', 'bg-earth-light',
    'bg-cream', 'bg-cream-dark',
    'bg-charcoal', 'bg-charcoal-light',
    'bg-gold', 'bg-gold-light', 'bg-gold-dark',
    'text-olive', 'text-forest', 'text-earth', 'text-cream', 'text-charcoal', 'text-gold',
    'border-olive', 'border-forest', 'border-earth', 'border-cream', 'border-gold',
  ],
};
