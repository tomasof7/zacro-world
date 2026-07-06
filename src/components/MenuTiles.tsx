"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { MenuTile } from "@/data/siteContent";

// Rejilla de iconos tipo menú de consola (referencia física ZACRO). Cuadrícula
// 2x2 con divisores entre celdas, ícono propio en imagen (public/icons/...) y
// label oscuro (la rejilla vive siempre sobre el panel claro del menú), con
// una entrada escalonada al montar para un acabado más pulido.

interface MenuTilesProps {
  tiles: MenuTile[];
  onNavigate?: () => void;
}

export default function MenuTiles({ tiles, onNavigate }: MenuTilesProps) {
  return (
    <div className="mx-auto grid max-w-md grid-cols-2 divide-x divide-y divide-black/15">
      {tiles.map((tile, i) => {
        const content = (
          <>
            {/* Ícono. */}
            <span className="flex h-16 items-end justify-center transition-transform group-hover:-translate-y-0.5 sm:h-20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={tile.icon}
                alt=""
                className="h-14 w-14 object-contain sm:h-20 sm:w-20"
              />
            </span>
            {/* Label, fuente pixel. */}
            <span className="mt-2.5 block text-center font-pixel text-[9px] uppercase leading-tight text-void sm:text-[11px]">
              {tile.label}
            </span>
          </>
        );

        const motionProps = {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.35,
            delay: i * 0.06,
            ease: [0.16, 1, 0.3, 1] as const,
          },
        };

        return tile.external ? (
          <motion.a
            key={tile.label}
            href={tile.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onNavigate}
            className="group flex flex-col items-center justify-center px-4 py-6 sm:py-8"
            {...motionProps}
          >
            {content}
          </motion.a>
        ) : (
          <motion.div key={tile.label} className="flex" {...motionProps}>
            <Link
              href={tile.href}
              onClick={onNavigate}
              className="group flex w-full flex-col items-center justify-center px-4 py-6 sm:py-8"
            >
              {content}
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
