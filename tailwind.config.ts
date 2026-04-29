import type { Config } from "tailwindcss";

/**
 * Tokens map directly to the live moony.si CSS — see docs/design-tokens.md.
 */
const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        body: "#f0f1f6",
        ink: "#3d465a",
        muted: "#929eb8",
        borderSoft: "#e9eaf3",
        borderTable: "#e6e6ed",
        cardSoft: "#fbfbfd",
        sidebar: {
          from: "#1f1d2c",
          to: "#383261",
          accent: "#81b3ff",
        },
        primary: {
          from: "#00448d",
          to: "#00a2d7",
          fromHover: "#0456af",
          toHover: "#02b4ef",
        },
        statusPresent: "#0E7C66",
        statusPresentBg: "#D7F1E7",
        statusAbsent: "#B83458",
        statusAbsentBg: "#F8D7DF",
      },
      fontFamily: {
        sans: ['"Muli"', "system-ui", "sans-serif"],
      },
      borderRadius: {
        pill: "25px",
        card: "3px",
        plate: "11px",
        sidebar: "12px",
      },
      boxShadow: {
        pill: "0 1px 16px 0 rgba(197, 197, 197, 0.5)",
        card: "0 1px 15px 1px rgba(52, 40, 104, 0.01)",
        soft: "0 2px 10px 0 rgba(0, 0, 0, 0.12)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
