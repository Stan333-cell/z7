/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        neutral: {
          750: '#323232',
          850: '#1f1f1f',
          950: '#0a0a0a',
        },
        emerald: {
          DEFAULT: '#00A86B',
          dark: '#007F5F',
        },
        charcoal: {
          DEFAULT: '#1A1A1A',
          dark: '#0C0C0C',
          mid: '#2E2E2E',
        },
        silver: {
          DEFAULT: '#B0B0B0',
          light: '#C8C8C8',
          dark: '#808080',
        },
        gold: {
          DEFAULT: '#E4B12F',
          light: '#F9C642',
        },
      },
      backgroundImage: {
        'gradient-flow': 'linear-gradient(180deg, #0C0C0C 0%, #1A1A1A 35%, #2E2E2E 70%, #0C0C0C 100%)',
        'silver-wash': 'linear-gradient(135deg, #2E2E2E 0%, #B0B0B0 50%, #2E2E2E 100%)',
        'silver-glow': 'linear-gradient(145deg, #C8C8C8, #B0B0B0)',
      },
      boxShadow: {
        'silver-glow': '0 0 20px rgba(200,200,200,0.4)',
        'silver-glow-lg': '0 0 35px rgba(200,200,200,0.6)',
        'silver-glow-xl': '0 0 50px rgba(200,200,200,0.8)',
      },
      textShadow: {
        'silver-glow': '0 0 20px rgba(200,200,200,0.6), 0 0 40px rgba(200,200,200,0.4)',
        'silver-glow-lg': '0 0 30px rgba(200,200,200,0.8), 0 0 60px rgba(200,200,200,0.5)',
      },
    },
  },
  plugins: [],
};
