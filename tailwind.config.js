/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(240, 80%, 50%)',
        'primary-dark': 'hsl(240, 80%, 40%)', // Darker variant for better contrast
        accent: 'hsl(170, 70%, 45%)',
        'accent-dark': 'hsl(170, 70%, 35%)', // Darker variant for better contrast
        bg: 'hsl(220, 10%, 95%)',
        'bg-dark': 'hsl(220, 15%, 20%)', // Dark mode background
        surface: 'hsl(0, 0%, 100%)',
        'surface-dark': 'hsl(220, 15%, 25%)', // Dark mode surface
        text: 'hsl(220, 10%, 20%)',
        'text-dark': 'hsl(220, 10%, 90%)', // Dark mode text
        muted: 'hsl(220, 10%, 45%)', // Improved contrast from 60% to 45%
        'muted-dark': 'hsl(220, 10%, 70%)', // Dark mode muted text
        border: 'hsl(220, 10%, 90%)',
        'border-dark': 'hsl(220, 10%, 30%)', // Dark mode border
        success: 'hsl(142, 71%, 40%)', // Darker for better contrast
        'success-dark': 'hsl(142, 71%, 45%)', // Dark mode success
        danger: 'hsl(0, 84%, 55%)', // Slightly darker for better contrast
        'danger-dark': 'hsl(0, 84%, 60%)', // Dark mode danger
        focus: 'hsl(240, 100%, 60%)', // Focus outline color
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 10%, 20%, 0.1)',
        'button': '0 2px 8px hsla(220, 10%, 20%, 0.15)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 200ms cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slideUp 200ms cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
