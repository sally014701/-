/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'blue-25': '#f8faff',
        'green-25': '#f8fffe',
        'gray-25': '#fafafa',
        'indigo-25': '#f8f9ff',
        'purple-25': '#fdf8ff',
        'pink-25': '#fef8ff',
        'orange-25': '#fff8f5',
        'teal-25': '#f5fffe',
      },
    },
  },
  plugins: [],
};
