/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        primary: {
          orange: '#FF9F43', // 温暖的橙黄色主色
          green: '#26DE81',   // 清新的草绿色代表生命与活力
        },
        secondary: {
          pink: '#FDA7DF',    // 浅粉色用于积极情绪
          blue: '#45AAF2',    // 浅蓝色用于科技感元素
        }
      },
    },
  },
  plugins: [],
};
