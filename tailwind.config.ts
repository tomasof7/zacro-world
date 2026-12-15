import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        // Horizontal TV: same threshold that swaps the frame in globals.css.
        tv: { raw: "(min-aspect-ratio: 865/1000)" },
        // Vertical TV on the shortest phones.
        "phone-low": {
          raw: "(max-aspect-ratio: 864/1000) and (max-height: 590px)",
        },
        // Horizontal TV with room to spare (desktop, large tablets).
        "tv-wide": {
          raw: "(min-aspect-ratio: 865/1000) and (min-width: 900px)",
        },
        // Same, on short laptop windows: tighter so the sizes stay visible.
        "tv-low": {
          raw: "(min-aspect-ratio: 865/1000) and (min-width: 900px) and (max-height: 740px)",
        },
        // Horizontal TV on a phone lying on its side.
        "tv-short": {
          raw: "(min-aspect-ratio: 865/1000) and (max-height: 500px)",
        },
      },
      colors: {
        // ZACRO palette — reduced, raw, editorial. Mostly black / off-white /
        // gray, with minimal flat accents (no neon, no gradients).
        void: "#050505", // powered-off screen background (tube black)
        ash: "#141414", // inner panels
        panel: "#d8d6ce", // light menu surface (powered-on screen gray)
        smoke: "#2a2a28", // soft borders on dark
        line: "#3a3a37", // visible borders
        bone: "#eceae4", // primary text (bone white)
        dust: "#8f8d88", // secondary / muted text
        // TV shell (brushed silver aluminum).
        shell: "#b7b6b2", // frame front face
        shellLight: "#f1f1ef", // lit bevels
        shellDark: "#7d7c76", // shadowed bevels
        bezel: "#1c1c1c", // sunken black bezel around the tube
        nameplate: "#5b5a54", // engraved text on the shell
        // Console-style menu accents (icon labels). Flat, not neon.
        menuOrange: "#d8722c",
        menuGreen: "#3f7a3a",
        menuRed: "#c23a2a",
        led: "#ff7a1a", // power LED
      },
      fontFamily: {
        // pixel = NES bitmap; term = tube terminal; display = Oswald.
        pixel: ["var(--font-pixel)", "monospace"],
        term: ["var(--font-term)", "ui-monospace", "monospace"],
        mono: ["var(--font-term)", "ui-monospace", "monospace"],
        display: [
          "var(--font-display)",
          "Arial Narrow",
          "Impact",
          "sans-serif",
        ],
        logo: ["var(--font-logo)", "Impact", "sans-serif"],
      },
      letterSpacing: {
        brand: "0.3em",
      },
      keyframes: {
        // Teleshopping crawl: the track holds the text twice, so -50% loops.
        crawl: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        // Burst of static when the channel or the view changes.
        zap: {
          "0%": { opacity: "0.95" },
          "60%": { opacity: "0.7" },
          "100%": { opacity: "0" },
        },
        // Dry, fast flicker (tube blink, not dramatic).
        flicker: {
          "0%, 100%": { opacity: "1" },
          "3%": { opacity: "0.7" },
          "3.5%": { opacity: "1" },
          "50%": { opacity: "0.92" },
          "50.5%": { opacity: "1" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        // Dry fade (no long travel, more of a "appear").
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        // Short block reveal.
        blockIn: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        // Console-style cursor blink.
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        // Faint twinkle of the starfield stars.
        twinkle: {
          "0%, 100%": { opacity: "0.25" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        crawl: "crawl 26s linear infinite",
        zap: "zap 0.28s steps(4) both",
        flicker: "flicker 4s infinite steps(1)",
        scanline: "scanline 7s linear infinite",
        fadeIn: "fadeIn 0.4s ease-out both",
        blockIn: "blockIn 0.35s ease-out both",
        blink: "blink 1.1s step-end infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
