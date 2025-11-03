/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: 'var(--color-border)', /* golden-border */
        input: 'var(--color-input)', /* dark-surface */
        ring: 'var(--color-ring)', /* gold */
        background: 'var(--color-background)', /* rich-black */
        foreground: 'var(--color-foreground)', /* white */
        primary: {
          DEFAULT: 'var(--color-primary)', /* black */
          foreground: 'var(--color-primary-foreground)' /* white */
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)', /* charcoal */
          foreground: 'var(--color-secondary-foreground)' /* off-white */
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)', /* red-500 */
          foreground: 'var(--color-destructive-foreground)' /* white */
        },
        muted: {
          DEFAULT: 'var(--color-muted)', /* charcoal */
          foreground: 'var(--color-muted-foreground)' /* silver */
        },
        accent: {
          DEFAULT: 'var(--color-accent)', /* gold */
          foreground: 'var(--color-accent-foreground)' /* black */
        },
        popover: {
          DEFAULT: 'var(--color-popover)', /* charcoal */
          foreground: 'var(--color-popover-foreground)' /* off-white */
        },
        card: {
          DEFAULT: 'var(--color-card)', /* dark-surface */
          foreground: 'var(--color-card-foreground)' /* white */
        },
        success: {
          DEFAULT: 'var(--color-success)', /* green-400 */
          foreground: 'var(--color-success-foreground)' /* black */
        },
        warning: {
          DEFAULT: 'var(--color-warning)', /* amber-500 */
          foreground: 'var(--color-warning-foreground)' /* black */
        },
        error: {
          DEFAULT: 'var(--color-error)', /* red-500 */
          foreground: 'var(--color-error-foreground)' /* white */
        },
        neon: {
          DEFAULT: 'var(--color-neon)', /* blue-violet */
          foreground: 'var(--color-neon-foreground)' /* white */
        }
      },
      fontFamily: {
        'headline': ['Playfair Display', 'serif'],
        'body': ['Inter', 'sans-serif'],
        'cta': ['Montserrat', 'sans-serif'],
        'accent': ['Cormorant Garamond', 'serif'],
        'sans': ['Inter', 'sans-serif'],
        'serif': ['Playfair Display', 'serif']
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }]
      },
      spacing: {
        '13': '3.25rem', /* 52px - golden ratio */
        '21': '5.25rem', /* 84px - golden ratio */
        '34': '8.5rem', /* 136px - golden ratio */
        '55': '13.75rem' /* 220px - golden ratio */
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      boxShadow: {
        'golden': '0 0 20px rgba(255, 215, 0, 0.3)',
        'golden-subtle': '0 4px 20px rgba(255, 215, 0, 0.15)',
        'golden-glow': '0 0 30px rgba(255, 215, 0, 0.5)',
        'cinematic': '0 25px 50px -12px rgba(0, 0, 0, 0.8)'
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-golden': 'pulse-golden 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'light-glow': 'lightGlow 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        'pulse-golden': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255, 215, 0, 0.7)' },
          '70%': { boxShadow: '0 0 0 10px rgba(255, 215, 0, 0)' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        lightGlow: {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '0.5' }
        }
      },
      backdropBlur: {
        'luxury': '20px'
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'cinematic': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      },
      transitionDuration: {
        '300': '300ms',
        '400': '400ms',
        '500': '500ms'
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('tailwindcss-animate')
  ]
}
