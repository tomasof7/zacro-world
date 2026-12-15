import type { Metadata, Viewport } from "next";
import { Oswald, VT323, Press_Start_2P, Bungee } from "next/font/google";
import "@/styles/globals.css";
import ViaTracker from "@/components/ViaTracker";
import { brandName, tagline } from "@/data/siteContent";

// CRT system fonts, exposed as CSS vars consumed by tailwind.config:
// - pixel: "Press Start 2P" (NES bitmap) for console-style prompts/labels.
// - term: "VT323" (tube terminal) for screen text / lists / bodies.
// - display: condensed Oswald, residual use in large metadata.
// - logo: "Bungee" (retro block) for the ZACRO wordmark (nameplate + cover).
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
  metadataBase: new URL("https://www.zacro.world"),
  openGraph: {
    siteName: brandName,
    locale: "es_CO",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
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
        <ViaTracker />
        {children}
      </body>
    </html>
  );
}
