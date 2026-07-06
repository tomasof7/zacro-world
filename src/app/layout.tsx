import type { Metadata, Viewport } from "next";
import { Oswald, VT323, Press_Start_2P, Bungee } from "next/font/google";
import "@/styles/globals.css";
import { brandName, tagline } from "@/data/siteContent";

// Fuentes del sistema CRT:
// - pixel: "Press Start 2P" (bitmap NES) para prompts/labels tipo consola.
// - term: "VT323" (terminal de tubo) para texto de pantalla / listas / cuerpos.
// - display: Oswald condensada, uso residual en metadatos grandes.
// - logo: "Bungee" (bloque retro) para el wordmark ZACRO (nameplate + portada).
// Se exponen como CSS vars que consume tailwind.config.
const pixel = Press_Start_2P({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pixel",
  display: "swap",
});

const term = VT323({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-term",
  display: "swap",
});

const display = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-display",
  display: "swap",
});

const logo = Bungee({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-logo",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${brandName} — ${tagline}`,
  description:
    "Archivo visual y transmisión de ZACRO. Fútbol, calle e interferencia.",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${pixel.variable} ${term.variable} ${display.variable} ${logo.variable}`}
    >
      <body className="bg-black font-term text-bone antialiased">
        {children}
      </body>
    </html>
  );
}
