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
        maroon: {
          DEFAULT: "#800000",
          deep: "#5B0000",
          dark: "#470000",
          light: "#9B1D1D",
          muted: "#6B2727",
          tint: "#F7ECE9",
        },
        gold: {
          DEFAULT: "#D4AF37",
          bright: "#E2C15A",
          deep: "#B38E20",
          soft: "#EFE2B8",
          border: "#D8BC68",
        },
        ivory: {
          DEFAULT: "#FFF9F0",
          warm: "#FBF2E3",
          card: "#FFFDF9",
          sand: "#F3E8D6",
        },
        ink: {
          DEFAULT: "#302020",
          soft: "#5A4646",
          muted: "#7D6868",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "var(--font-hindi)", "Georgia", "serif"],
        display: ["var(--font-cinzel)", "var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "var(--font-hindi)", "system-ui", "sans-serif"],
        hindi: ["var(--font-hindi)", "sans-serif"],
      },
      boxShadow: {
        sacred: "0 14px 36px -12px rgba(71, 0, 0, 0.14)",
        "sacred-lg": "0 24px 60px -18px rgba(71, 0, 0, 0.22)",
        gold: "0 8px 24px -8px rgba(179, 142, 32, 0.35)",
      },
      backgroundImage: {
        "lotus-subtle":
          "radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.10), transparent 55%)",
        "arch-border":
          "linear-gradient(135deg, rgba(212, 175, 55, 0.55) 0%, rgba(128, 0, 0, 0.15) 50%, rgba(212, 175, 55, 0.55) 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;
