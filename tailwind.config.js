export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core deep-space palette
        base: '#030712',
        sec: '#0a1628',
        surface: '#0f1d32',

        // Brand colors
        deepSpace: '#002642',
        amaranth: '#840032',
        golden: '#E59500',

        // Functional
        primary: '#840032',
        accent: '#E59500',
        glow: '#E59500',

        // Glass
        glassBg: 'rgba(10, 22, 40, 0.6)',
        glassBorder: 'rgba(229, 149, 0, 0.12)',

        // Text
        txtHead: '#F0F0F5',
        txtSub: '#8B95A8',
        txtMuted: '#4A5568',
      },
      fontFamily: {
        heading: ['"Outfit"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease-in-out infinite',
        'streak': 'streak 2s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4', boxShadow: '0 0 20px rgba(229, 149, 0, 0.2)' },
          '50%': { opacity: '1', boxShadow: '0 0 40px rgba(229, 149, 0, 0.4)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        streak: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
      },
      backgroundSize: {
        '200%': '200% 200%',
      },
    },
  },
  plugins: [],
}
