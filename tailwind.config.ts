import type { Config } from "tailwindcss";
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ["var(--font-inter)"],
        diphylleia: ["var(--font-diphylleia)"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          blue: {
            50: "var(--color-brand-blue-50)",
            100: "var(--color-brand-blue-100)",
            150: "var(--color-brand-blue-150)",
            200: "var(--color-brand-blue-200)",
            300: "var(--color-brand-blue-300)",
            900: "var(--color-brand-blue-900)",
            950: "var(--color-brand-blue-950)",
          },
          gray: {
            200: "var(--color-brand-gray-200)",
          },
          scrollbar: "var(--color-brand-scrollbar)",
          accent: "var(--color-brand-accent)",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
