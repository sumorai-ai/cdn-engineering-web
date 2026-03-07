import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", ...defaultTheme.fontFamily.sans],
        mono: ["var(--font-jetbrains)", ...defaultTheme.fontFamily.mono],
      },
      colors: {
        navy: {
          DEFAULT: "#0A1628",
          800: "#0F2035",
          600: "#1E3A5F",
        },
        blue: {
          100: "#E8F0FB",
          400: "#4A8DD6",
          500: "#2D6CB4",
          600: "#1E3A5F",
        },
        gold: {
          DEFAULT: "#C8A55A",
          light: "#D4B87A",
          dark: "#A68A3E",
        },
        gray: {
          50: "#F8F9FB",
          100: "#F1F3F5",
          200: "#DEE2E6",
          400: "#8B95A3",
          600: "#495057",
          800: "#212529",
        },
        success: "#2A9D6E",
        error: "#D64545",
        warning: "#E8A838",
      },
      fontSize: {
        display: ["56px", { lineHeight: "62px" }],
        h1: ["44px", { lineHeight: "52px" }],
        h2: ["32px", { lineHeight: "40px" }],
        h3: ["24px", { lineHeight: "32px" }],
        body: ["17px", { lineHeight: "28px" }],
        small: ["13px", { lineHeight: "20px" }],
      },
      spacing: {
        "space-1": "4px",
        "space-2": "8px",
        "space-3": "12px",
        "space-4": "16px",
        "space-5": "20px",
        "space-6": "24px",
        "space-8": "32px",
        "space-10": "40px",
        "space-12": "48px",
        "space-16": "64px",
        "space-20": "80px",
        "space-24": "96px",
      },
      maxWidth: {
        "container-sm": "640px",
        "container-md": "960px",
        "container-lg": "1200px",
        "container-xl": "1440px",
      },
      borderRadius: {
        "radius-sm": "4px",
        "radius-md": "8px",
        "radius-lg": "16px",
        "radius-xl": "24px",
        "radius-full": "9999px",
      },
      boxShadow: {
        xs: "0 1px 2px rgba(10,22,40,0.05)",
        sm: "0 2px 4px rgba(10,22,40,0.08)",
        md: "0 4px 12px rgba(10,22,40,0.12)",
        lg: "0 8px 24px rgba(10,22,40,0.16)",
        xl: "0 16px 48px rgba(10,22,40,0.20)",
      },
      zIndex: {
        nav: "100",
        overlay: "200",
        modal: "300",
        toast: "400",
      },
      screens: {
        wide: "1440px",
      },
    },
  },
  plugins: [],
};
export default config;
