export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#3A5A40',
          secondary: '#A3B18A',
          accent: '#DAD7CD',
        },
      },
      animation: {
        'noise': 'noise 1s steps(2) infinite',
      },
      keyframes: {
        noise: {
          '0%': { transform: 'translate3d(0, 9rem, 0)' },
          '10%': { transform: 'translate3d(-1rem, -4rem, 0)' },
          '20%': { transform: 'translate3d(-8rem, 2rem, 0)' },
          '30%': { transform: 'translate3d(9rem, -9rem, 0)' },
          '40%': { transform: 'translate3d(-2rem, 7rem, 0)' },
          '50%': { transform: 'translate3d(-9rem, -4rem, 0)' },
          '60%': { transform: 'translate3d(2rem, 6rem, 0)' },
          '70%': { transform: 'translate3d(7rem, -8rem, 0)' },
          '80%': { transform: 'translate3d(-9rem, 1rem, 0)' },
          '90%': { transform: 'translate3d(6rem, -5rem, 0)' },
          '100%': { transform: 'translate3d(-7rem, 0, 0)' },
        },
      },
    },
  },
  plugins: [],
}