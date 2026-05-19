/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Toss design tokens
        brand: {
          50: '#e8f3ff',
          100: '#d3e5ff',
          400: '#5b9bff',
          500: '#3182f6',
          600: '#2272eb',
          700: '#1b64da',
        },
        ink: {
          50: '#f9fafb',
          100: '#f2f4f6',
          200: '#e5e8eb',
          300: '#d1d6db',
          400: '#b0b8c1',
          500: '#8b95a1',
          600: '#6b7684',
          700: '#4e5968',
          800: '#333d4b',
          900: '#191f28',
        },
        success: '#03b26c',
        danger: '#f04452',
        warn: '#fe9800',
        caution: '#ffc342',
      },
      fontFamily: {
        sans: [
          'Pretendard',
          'Pretendard Variable',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'Apple SD Gothic Neo',
          'Noto Sans KR',
          'sans-serif',
        ],
      },
      fontSize: {
        // additional sizes per spec
        '11': ['11px', '16px'],
        '13': ['13px', '20px'],
      },
      boxShadow: {
        card: '0px 2px 8px rgba(0,0,0,0.06)',
        cardHover: '0px 8px 24px rgba(0,0,0,0.10)',
        elev: '0px 4px 12px rgba(0,0,0,0.08)',
        modal: '0px 12px 32px rgba(0,0,0,0.18)',
      },
      borderRadius: {
        xs: '6px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '20px',
        '2xl': '24px',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        floatIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        screenIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.6s linear infinite',
        floatIn: 'floatIn 0.5s ease forwards',
        screenIn: 'screenIn 0.35s cubic-bezier(0.22,1,0.36,1) forwards',
      },
    },
  },
  plugins: [],
};
