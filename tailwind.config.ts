import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette — coastal minimalism
        ink: "#1E4D6B",      // deep Mediterranean blue (primary accent)
        sea: "#2E5AAC",      // logo blue
        sand: "#E8DDCF",     // warm sand
        shell: "#F6F2EB",    // soft off-white background
        paper: "#FFFFFF",    // pure white dominance
        graphite: "#1A1A1A", // near-black text
      },
      fontFamily: {
        // Elegant serif for headings, modern sans for body
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      letterSpacing: {
        luxe: "0.35em",
        wide2: "0.2em",
      },
      boxShadow: {
        // Soft shadows only — no harsh borders
        soft: "0 20px 60px -25px rgba(30, 77, 107, 0.25)",
        glass: "0 8px 40px -12px rgba(30, 77, 107, 0.18)",
        lift: "0 30px 80px -30px rgba(30, 77, 107, 0.35)",
      },
      backdropBlur: {
        xs: "2px",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slow-zoom": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.12)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.22,1,0.36,1) forwards",
        "slow-zoom": "slow-zoom 18s ease-out forwards",
        float: "float 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
