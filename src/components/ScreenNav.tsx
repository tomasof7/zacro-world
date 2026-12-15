"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { homeMenuTiles } from "@/data/siteContent";
import PixelEarth from "./PixelEarth";
import MenuPanel from "./MenuPanel";
import StaticEffect from "./StaticEffect";

// Overlaid navigation inside the screen. Not a navbar: a pair of OSD-style
// controls — the pixel Earth (top-left) that returns to /home, and a MENU
// button (top-right) that opens the icon grid over static.

interface ScreenNavProps {
  tone?: "dark" | "light";
}

export default function ScreenNav({ tone = "dark" }: ScreenNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const onHome = pathname === "/home";
  const textColor = tone === "light" ? "text-void/70" : "text-bone";

  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between px-3 py-2.5 sm:px-4">
        {/* Earth = back to home (hidden when already on home). */}
        {!onHome ? (
          <Link href="/home" aria-label="Volver al inicio" className="group pointer-events-auto">
            <PixelEarth className="transition-transform group-hover:scale-110" />
          </Link>
        ) : (
          <span />
        )}

        {/* Menu button (hidden on /home: the grid is already visible). */}
        {!onHome ? (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menú"
            aria-expanded={open}
            className={`pointer-events-auto font-term text-base uppercase tracking-[0.15em] hover:text-bone ${textColor}`}
          >
            {open ? "[ X ]" : "[ MENÚ ]"}
          </button>
        ) : (
          <span />
        )}
      </div>

      {/* Menu overlay: static + icon grid. */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 z-40 flex items-center justify-center"
          >
            <button
              type="button"
              aria-label="Cerrar menú"
              onClick={() => setOpen(false)}
              className="absolute inset-0 cursor-default"
            >
              <StaticEffect />
            </button>
            <div className="relative z-10 w-full max-w-lg px-4">
              <MenuPanel
                tiles={homeMenuTiles}
                onNavigate={() => setOpen(false)}
                onToggle={() => setOpen(false)}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
