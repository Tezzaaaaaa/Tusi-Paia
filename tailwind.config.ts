// Reference Tailwind mapping for the official Tusi Paʻia design tokens.
// The current site is static HTML/CSS; this config documents the token contract
// for any future utility-class components without introducing a build dependency.
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./*.html", "./assets/**/*.js"],
  theme: {
    extend: {
      colors: {
        background: "var(--background)", foreground: "var(--foreground)",
        card: { DEFAULT: "var(--card)", foreground: "var(--card-foreground)" },
        popover: { DEFAULT: "var(--popover)", foreground: "var(--popover-foreground)" },
        primary: { DEFAULT: "var(--primary)", foreground: "var(--primary-foreground)" },
        secondary: { DEFAULT: "var(--secondary)", foreground: "var(--secondary-foreground)" },
        muted: { DEFAULT: "var(--muted)", foreground: "var(--muted-foreground)" },
        accent: { DEFAULT: "var(--accent)", foreground: "var(--accent-foreground)" },
        destructive: "var(--destructive)", success: "var(--success)", info: "var(--info)", warning: "var(--warning)",
        border: "var(--border)", input: "var(--input)", ring: "var(--ring)",
      },
      borderRadius: { sm: "4px", md: "8px", lg: "12px" },
      spacing: { 1: "4px", 2: "8px", 4: "16px", 6: "24px", 8: "32px" },
      fontFamily: {
        scripture: ["EB Garamond", "Tusi Paia Revival", "Noto Serif", "Georgia", "serif"],
        heading: ["Tusi Paia Revival Display", "Tusi Paia Label", "Open Sans", "sans-serif"],
        sans: ["Tusi Paia Label", "Open Sans", "Noto Sans", "system-ui", "sans-serif"],
        intl: ["Noto Sans", "Noto Serif", "sans-serif"],
      },
    },
  },
} satisfies Config;
