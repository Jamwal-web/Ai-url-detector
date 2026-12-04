import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#030712",
          900: "#060d1f",
          850: "#0a1530",
          800: "#0e1d40",
          700: "#152957",
        },
        cyber: {
          blue: "#2563eb",
          electric: "#3b82f6",
          cyan: "#06b6d4",
          glow: "#22d3ee",
        },
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "Cascadia Code", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "scan-line": "scanLine 2.4s linear infinite",
      },
      keyframes: {
        scanLine: {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "20%": { opacity: "0.75" },
          "80%": { opacity: "0.75" },
          "100%": { transform: "translateY(400%)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
