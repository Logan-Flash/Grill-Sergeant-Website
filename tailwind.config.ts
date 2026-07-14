import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/pages/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ember: {
          50: "#fff5ec",
          100: "#ffe9d2",
          500: "#f97316",
          700: "#c2410c",
          900: "#7c2d12"
        },
        charcoal: "#171717",
        smoke: "#f8f5f2"
      },
      fontFamily: {
        heading: ["Bebas Neue", "Oswald", "sans-serif"],
        body: ["Manrope", "Segoe UI", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
