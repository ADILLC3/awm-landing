import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B1220", // navy-black, base background
          800: "#111A2C",
          700: "#182338",
        },
        paper: {
          DEFAULT: "#F5F6F3", // warm off-white, not cream
          dim: "#EDEFEA",
        },
        slate: {
          soft: "#8A93A6", // muted gray for secondary text on dark
        },
        gold: {
          DEFAULT: "#C99A4B", // ledger-gold accent, used sparingly
          light: "#E4C989",
        },
        forest: {
          DEFAULT: "#123028", // dark green, used for the course section
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        sm: "4px",
        md: "6px",
      },
    },
  },
  plugins: [],
};
export default config;
