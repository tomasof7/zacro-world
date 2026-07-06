"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { homeMenuTiles } from "@/data/siteContent";
import PixelEarth from "./PixelEarth";
import MenuPanel from "./MenuPanel";
import StaticEffect from "./StaticEffect";

// Navegación superpuesta DENTRO de la pantalla. No es un navbar: es un par de
// controles tipo OSD — la Tierra pixelada (arriba-izq) que vuelve a /home, y un
// botón MENÚ (arriba-der) que abre la rejilla de iconos sobre estática.

interface ScreenNavProps {
  tone?: "dark" | "light";
}

export default function ScreenNav({ tone = "dark" }: ScreenNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const onHome = pathname === "/home";
  const textColor = tone === "light" ? "text-void/70" : "text-dust";

  return (
    <>
      <div className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-3 py-2.5 sm:px-4">
        {/* Tierra = volver a home (oculta si ya estás en home). */}
        {!onHome ? (
          <Link href="/home" aria-label="Volver al inicio" className="group">
            <PixelEarth className="transition-transform group-hover:scale-110" />
          </Link>
        ) : (
          <span />
        )}

        {/* Botón menú (oculto en /home: la rejilla ya está a la vista). */}
        {!onHome ? (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menú"
            aria-expanded={open}
            className={`font-term text-base uppercase tracking-[0.15em] hover:text-bone ${textColor}`}
          >
            {open ? "[ X ]" : "[ MENÚ ]"}
          </button>
        ) : (
          <span />
        )}
      </div>

      {/* Overlay del menú: estática + rejilla de iconos. */}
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
