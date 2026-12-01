/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        icu: {
          bg: '#0B1220',
          surface: '#121B2E',
          border: '#22304A',
          cyan: '#22D3EE',
          lime: '#A3E635',
          amber: '#F59E0B',
          crimson: '#F43F5E',
        },
        text: {
          primary: '#F1F5F9',
          secondary: '#94A3B8',
          muted: '#64748B',
          onCyan: '#082F36',
          onLime: '#14530C',
          onAmber: '#451A03',
          onCrimson: '#450A0E',
        },
      },
      backgroundImage: {
        'icu-gradient': 'radial-gradient(ellipse 80% 50% at 50% 0%, #121B2E 0%, #0B1220 60%, #050910 100%)',
        'icu-radial-glow': 'radial-gradient(circle at 50% 50%, rgba(34, 211, 238, 0.08) 0%, transparent 70%)',
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(34, 211, 238, 0.15), 0 0 40px rgba(34, 211, 238, 0.1)',
        'glow-lime': '0 0 20px rgba(163, 230, 53, 0.15), 0 0 40px rgba(163, 230, 53, 0.1)',
        'glow-amber': '0 0 20px rgba(245, 158, 11, 0.15), 0 0 40px rgba(245, 158, 11, 0.1)',
        'glow-crimson': '0 0 20px rgba(244, 63, 94, 0.15), 0 0 40px rgba(244, 63, 94, 0.1)',
      },
      keyframes: {
        'pulse-line': {
          '0%, 100%': { transform: 'scaleX(0)', opacity: '0' },
          '10%': { transform: 'scaleX(0.1)', opacity: '0.5' },
          '25%': { transform: 'scaleX(0.5)', opacity: '1' },
          '40%': { transform: 'scaleX(1)', opacity: '0.8' },
          '55%': { transform: 'scaleX(1)', opacity: '0.5' },
          '70%': { transform: 'scaleX(0.5)', opacity: '0.2' },
          '85%': { transform: 'scaleX(0.1)', opacity: '0' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(34, 211, 238, 0.15)' },
          '50%': { boxShadow: '0 0 30px rgba(34, 211, 238, 0.3), 0 0 60px rgba(34, 211, 238, 0.2)' },
        },
      },
      animation: {
        'pulse-line': 'pulse-line 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        mono: ['var(--font-jetbrains-mono)'],
      },
      typography: (theme: (path: string) => string) => ({
        icu: {
          css: {
            '--tw-prose-body': theme('colors.text.primary'),
            '--tw-prose-headings': theme('colors.text.primary'),
            '--tw-prose-lead': theme('colors.text.secondary'),
            '--tw-prose-links': theme('colors.icu.cyan'),
            '--tw-prose-bold': theme('colors.text.primary'),
            '--tw-prose-counters': theme('colors.text.muted'),
            '--tw-prose-bullets': theme('colors.icu.border'),
            '--tw-prose-hr': theme('colors.icu.border'),
            '--tw-prose-quotes': theme('colors.text.primary'),
            '--tw-prose-quote-borders': theme('colors.icu.lime'),
            '--tw-prose-captions': theme('colors.text.muted'),
            '--tw-prose-code': theme('colors.icu.amber'),
            '--tw-prose-pre-code': theme('colors.text.primary'),
            '--tw-prose-pre-bg': theme('colors.icu.surface'),
            '--tw-prose-th-borders': theme('colors.icu.border'),
            '--tw-prose-td-borders': theme('colors.icu.border'),
            '--tw-prose-invert-body': theme('colors.text.primary'),
            '--tw-prose-invert-headings': theme('colors.text.primary'),
            '--tw-prose-invert-lead': theme('colors.text.secondary'),
            '--tw-prose-invert-links': theme('colors.icu.cyan'),
            '--tw-prose-invert-bold': theme('colors.text.primary'),
            '--tw-prose-invert-counters': theme('colors.text.muted'),
            '--tw-prose-invert-bullets': theme('colors.icu.border'),
            '--tw-prose-invert-hr': theme('colors.icu.border'),
            '--tw-prose-invert-quotes': theme('colors.text.primary'),
            '--tw-prose-invert-quote-borders': theme('colors.icu.lime'),
            '--tw-prose-invert-captions': theme('colors.text.muted'),
            '--tw-prose-invert-code': theme('colors.icu.amber'),
            '--tw-prose-invert-pre-code': theme('colors.text.primary'),
            '--tw-prose-invert-pre-bg': theme('colors.icu.surface'),
            '--tw-prose-invert-th-borders': theme('colors.icu.border'),
            '--tw-prose-invert-td-borders': theme('colors.icu.border'),
            maxWidth: 'none',
            code: {
              backgroundColor: theme('colors.icu.surface'),
              padding: '0.125rem 0.375rem',
              borderRadius: '0.25rem',
              fontWeight: '500',
            },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
            pre: {
              backgroundColor: theme('colors.icu.surface'),
              border: `1px solid ${theme('colors.icu.border')}`,
            },
            blockquote: {
              borderLeftColor: theme('colors.icu.lime'),
              borderLeftWidth: '4px',
            },
            a: {
              textDecoration: 'none',
              '&:hover': { textDecoration: 'underline' },
            },
            'h1, h2, h3, h4': {
              color: theme('colors.text.primary'),
            },
            table: {
              width: '100%',
              borderCollapse: 'collapse',
            },
            th: {
              textAlign: 'left',
              padding: '0.75rem 1rem',
              borderBottom: `2px solid ${theme('colors.icu.border')}`,
            },
            td: {
              padding: '0.75rem 1rem',
              borderBottom: `1px solid ${theme('colors.icu.border')}`,
            },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}