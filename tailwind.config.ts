import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#06152A",
        ink: "#06152A",
        brand: "#0D83DD",
        aqua: "#19B89F",
        "page-bg": "var(--page-bg)",
        "surface-primary": "var(--surface-primary)",
        "surface-secondary": "var(--surface-secondary)",
        "surface-elevated": "var(--surface-elevated)",
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-muted": "var(--text-muted)",
        "text-inverse": "var(--text-inverse)",
        "border-subtle": "var(--border-subtle)",
        "border-strong": "var(--border-strong)",
        "accent-primary": "var(--accent-primary)",
        "accent-secondary": "var(--accent-secondary)",
        "accent-success": "var(--accent-success)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-roboto-condensed)", "Roboto Condensed", "Inter", "sans-serif"],
      },
      boxShadow: {
        premium: "0 30px 80px rgba(0, 74, 140, 0.16)",
        glow: "0 18px 50px rgba(13, 131, 221, 0.24)",
      },
      backgroundImage: {
        "navjyoti-radial":
          "radial-gradient(circle at 20% 20%, rgba(13, 131, 221, 0.16), transparent 30%), radial-gradient(circle at 80% 0%, rgba(134, 198, 32, 0.14), transparent 28%)",
      },
    },
  },
  plugins: [
    plugin(function ({ addVariant }) {
      addVariant("light", ":root:not(.dark) &");
    }),
  ],
};

export default config;
