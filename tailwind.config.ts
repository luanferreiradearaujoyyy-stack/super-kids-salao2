import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./sections/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta oficial da marca Super Kids
        brand: {
          blue: "#2DA9FF",
          "blue-dark": "#1489DE",
          "blue-light": "#EAF7FF",
          yellow: "#FFD32A",
          "yellow-dark": "#F2B900",
          red: "#FF3B30",
          "red-dark": "#E22E24",
          ink: "#173B52", // texto principal, contraste alto sobre branco
          "ink-soft": "#4A6B80",
          cream: "#FFFCF3", // fundo levemente quente, evita branco "clínico"
        },
      },
      fontFamily: {
        display: ["var(--font-baloo)", "system-ui", "sans-serif"],
        body: ["var(--font-nunito)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.75rem",
        blob: "2.5rem",
      },
      boxShadow: {
        soft: "0 12px 30px -8px rgba(23, 59, 82, 0.18)",
        card: "0 8px 24px -6px rgba(23, 59, 82, 0.12)",
        button: "0 6px 0 0 rgba(0,0,0,0.12)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(4deg)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseRing: {
          "0%": { boxShadow: "0 0 0 0 rgba(37, 211, 102, 0.55)" },
          "70%": { boxShadow: "0 0 0 14px rgba(37, 211, 102, 0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(37, 211, 102, 0)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 8s ease-in-out infinite",
        "pulse-ring": "pulseRing 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        wiggle: "wiggle 1.2s ease-in-out infinite",
        "accordion-down": "accordion-down 0.25s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
