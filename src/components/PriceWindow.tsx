"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { motion } from "framer-motion";
import { shopContent } from "@/data/siteContent";

// Horizontal TV: the price as a small program running on the TV: title bar, black LCD with the
// pixel horse galloping (12-frame sprite made from the enter animation) and the
// amount in LED orange. It can be dragged around the picture; its close button
// refuses to close it.

const { priceWindow, price } = shopContent.product;

export default function PriceWindow({
  bounds,
}: {
  /** Element the window cannot be dragged out of. */
  bounds: RefObject<HTMLElement | null>;
}) {
  const [refused, setRefused] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const refuse = () => {
    setRefused(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setRefused(false), 1400);
  };

  return (
    <motion.div
      drag
      dragConstraints={bounds}
      dragMomentum={false}
      dragElastic={0}
      className="bevel-out absolute bottom-2 right-2 z-20 hidden cursor-grab touch-none select-none bg-panel p-[3px] text-void active:cursor-grabbing tv:block tv-wide:bottom-5 tv-wide:right-5 tv-short:bottom-2 tv-short:right-2"
    >
      <div className="flex items-center justify-between gap-3 bg-void py-[3px] pl-1.5 pr-[3px] font-pixel text-[8px] leading-none text-bone tv-wide:text-[10px] tv-short:text-[8px]">
        <span aria-hidden>{priceWindow.title}</span>
        <button
          type="button"
          onClick={refuse}
          aria-label="Cerrar el precio"
          className="bevel-out flex h-4 w-4 items-center justify-center bg-panel text-[8px] text-void tv-wide:h-5 tv-wide:w-5 tv-short:h-4 tv-short:w-4"
        >
          x
        </button>
      </div>

      <div className="bevel-in mt-[3px] flex items-center gap-2 bg-void px-2 py-1.5 tv-wide:gap-3 tv-wide:px-3 tv-wide:py-3 tv-short:gap-2 tv-short:px-2 tv-short:py-1.5">
        <span
          aria-hidden
          className="pixel-horse shrink-0 [--px:1px] tv-wide:[--px:1.5px] tv-short:[--px:1px]"
        />
        <p
          aria-live="polite"
          className="min-w-[8.2em] whitespace-nowrap font-pixel text-[11px] leading-none text-led tv-wide:text-[17px] tv-short:text-[11px]"
        >
          {refused ? priceWindow.refuse : price}
        </p>
      </div>

      <p className="hidden px-1 pb-0.5 pt-1.5 font-term text-base leading-none tv-wide:block tv-short:hidden">
        {priceWindow.status}
      </p>
    </motion.div>
  );
}

// Vertical TV: the picture is small, so the price gets its own LCD strip below it
// instead of a window that would cover the boot.
export function PriceStrip() {
  return (
    <p className="relative flex h-9 shrink-0 items-center gap-2 overflow-hidden border-b border-line bg-void px-3 font-pixel text-[15px] leading-none text-led tv:hidden">
      <span aria-hidden className="pixel-horse shrink-0 [--px:1px]" />
      <span
        aria-hidden
        className="h-0 flex-1 translate-y-[11px] border-b-2 border-dotted border-dust/70"
      />
      {price}
    </p>
  );
}
