import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ============================================================
        // Paleta ZACRO — reducida, cruda, editorial.
        // Casi todo es negro / blanco sucio / gris. Los acentos son
        // MÍNIMOS y planos (no neón, no gradientes).
        // ============================================================
        void: "#050505", // fondo de pantalla apagada (negro tubo)
        ash: "#141414", // paneles internos
        panel: "#d8d6ce", // superficie CLARA del menú (gris pantalla encendida)
        smoke: "#2a2a28", // bordes suaves en oscuro
        line: "#3a3a37", // bordes visibles
        bone: "#eceae4", // texto principal (blanco hueso)
        dust: "#8f8d88", // texto secundario / apagado
        // Carcasa del televisor (aluminio plateado cepillado).
        shell: "#b7b6b2", // cara frontal del marco
        shellLight: "#f1f1ef", // biseles iluminados
        shellDark: "#7d7c76", // biseles en sombra
        bezel: "#1c1c1c", // bisel negro hundido alrededor del tubo
        nameplate: "#5b5a54", // texto grabado sobre la carcasa
        // Acentos de menú tipo consola (labels de iconos). Planos, no neón.
        menuOrange: "#d8722c",
        menuGreen: "#3f7a3a",
        menuRed: "#c23a2a",
        led: "#ff7a1a", // LED de encendido
      },
      fontFamily: {
        // pixel = bitmap NES; term = terminal de tubo; display = Oswald.
        pixel: ["var(--font-pixel)", "monospace"],
        term: ["var(--font-term)", "ui-monospace", "monospace"],
        mono: ["var(--font-term)", "ui-monospace", "monospace"],
        display: ["var(--font-display)", "Arial Narrow", "Impact", "sans-serif"],
        logo: ["var(--font-logo)", "Impact", "sans-serif"],
      },
      letterSpacing: {
        brand: "0.3em",
      },
      keyframes: {
        // Flicker más seco y rápido (parpadeo de tubo, no dramático).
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
        // Fade seco (sin desplazamiento largo, más de "aparece").
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        // Aparición corta de bloque.
        blockIn: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        // Parpadeo de cursor tipo consola.
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        // Parpadeo tenue de estrellas del campo estelar.
        twinkle: {
          "0%, 100%": { opacity: "0.25" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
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
