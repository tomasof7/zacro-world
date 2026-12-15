"use client";

import { useEffect, useRef, useState } from "react";
import { shopContent } from "@/data/siteContent";
import type { ShopView } from "@/data/siteContent";
import PriceWindow, { PriceStrip } from "./PriceWindow";
import { orderLink, questionLink, readVia, waitlistLink } from "@/lib/whatsapp";

// Pirate teleshopping channel. Picture on one side, order panel on the other
// (stacked when the TV is vertical; the `tv:` variant means horizontal TV). Channel 01 sells the current drop by size and
// hands the order to WhatsApp already written; channel 02 is a scrambled signal
// that collects the waitlist for the next drop.

type Channel = "product" | "next";

const { product, next, copy, onAir } = shopContent;

function Picture({ view }: { view: ShopView }) {
  if (view.kind === "video") {
    return (
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={view.src}
        poster="/shop/poster.webp"
        aria-label={view.alt}
        autoPlay
        loop
        muted
        playsInline
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={view.src}
      alt={view.alt}
      className={
        view.kind === "cutout"
          ? "absolute inset-0 h-full w-full object-contain p-1 pt-5 mix-blend-multiply tv:p-8"
          : "absolute inset-0 h-full w-full object-cover"
      }
    />
  );
}

export default function Teleshop() {
  const [channel, setChannel] = useState<Channel>("product");
  const [viewIndex, setViewIndex] = useState(0);
  const [size, setSize] = useState<number | null>(null);
  const [via, setVia] = useState("WEB");
  const keypad = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLElement>(null);

  // After mount: the tag lives in sessionStorage, which the server cannot see.
  useEffect(() => setVia(readVia()), []);

  const selling = channel === "product";
  const view = product.views[viewIndex];
  const left = product.sizes.find((s) => s.size === size)?.stock ?? 0;
  const total = product.sizes.reduce((sum, s) => sum + s.stock, 0);

  const stockNote =
    size === null
      ? `Quedan ${total} de ${product.edition} pares`
      : left <= 2
        ? `Talla ${size}: ${left === 1 ? "último par" : `últimos ${left} pares`}`
        : `Talla ${size}: quedan ${left} pares`;

  const ctaClass =
    "bevel-out flex min-h-[52px] w-full items-center justify-center px-3 py-3 text-center font-pixel text-[10px] uppercase leading-relaxed sm:text-xs";

  return (
    <div className="flex min-h-full flex-col tv:h-full tv:flex-row">
      {/* PICTURE */}
      <section
        ref={picture}
        aria-label={selling ? product.name : next.name}
        className={`relative min-h-[132px] phone-low:min-h-[104px] flex-1 overflow-hidden tv:h-full tv:w-[54%] tv:flex-none ${
          selling && view.kind === "cutout" ? "bg-panel" : "bg-void"
        }`}
      >
        {selling ? (
          <Picture view={view} />
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={next.src}
              alt="Silueta pixelada de una bota negra"
              className="animate-flicker absolute inset-0 h-full w-full scale-[1.03] object-cover opacity-80"
              style={{ imageRendering: "pixelated" }}
            />
            <div
              aria-hidden
              className="noise absolute inset-0 opacity-40 mix-blend-overlay"
            />
            <div
              aria-hidden
              className="animate-scanline absolute inset-0 bg-gradient-to-b from-transparent via-white/25 to-transparent"
            />
          </>
        )}

        {/* Static burst: remounts (and replays) on every change. */}
        <div
          key={`${channel}-${viewIndex}`}
          aria-hidden
          className="noise animate-zap pointer-events-none absolute inset-0 z-10 bg-bone motion-reduce:hidden"
        />

        {/* Keeps the ScreenNav controls readable over any picture. */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 z-10 h-12 bg-gradient-to-b from-void/80 to-transparent"
        />

        {/* Channel number, top-center: the corners belong to ScreenNav. */}
        <p className="absolute left-1/2 top-3.5 z-20 flex -translate-x-1/2 items-center gap-2 font-pixel text-[10px] leading-none text-bone">
          <span
            aria-hidden
            className="animate-blink h-2 w-2 rounded-full bg-menuRed"
          />
          {selling ? product.channel : next.channel}
        </p>

        {selling && <PriceWindow bounds={picture} />}
      </section>

      {/* ORDER PANEL */}
      <section className="relative flex min-w-0 flex-none flex-col tv:flex-1 bg-panel text-void tv:min-h-0">
        <div
          className="scanlines-light pointer-events-none absolute inset-0"
          aria-hidden
        />

        {/* Title bar of the order program. It also backs the MENU button, which
            sits over this panel when the TV is horizontal. */}
        <p
          aria-hidden
          className="hidden h-11 shrink-0 items-center bg-void px-4 font-pixel text-[10px] text-bone tv:flex"
        >
          <span className="hidden tv-wide:inline tv-short:hidden">
            {selling ? product.program : next.channel}
          </span>
        </p>

        {selling && <PriceStrip />}

        {/* Inventory: one pixel-art slot per view. */}
        {selling && (
          <div
            className="relative grid shrink-0 grid-cols-5 gap-1 p-1.5 tv:px-3 tv:pb-0 tv:pt-3 tv-wide:gap-2 tv-wide:px-7 tv-wide:pt-5 tv-low:pt-2.5 tv-short:hidden"
            role="group"
            aria-label="Cambiar la imagen"
          >
            {product.views.map((v, i) => (
              <button
                key={v.label}
                type="button"
                onClick={() => setViewIndex(i)}
                aria-pressed={i === viewIndex}
                className={`flex flex-col items-center gap-0.5 px-0.5 pb-1 pt-1 font-term text-[15px] leading-none tv-wide:text-lg ${
                  i === viewIndex
                    ? "bevel-in bg-void text-bone"
                    : "bevel-out bg-panel text-void hover:brightness-105"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={v.thumb}
                  alt=""
                  className={`h-8 w-8 phone-low:hidden tv-wide:h-[min(4rem,9vh)] tv-wide:w-[min(4rem,9vh)] tv-low:h-9 tv-low:w-9 ${
                    i === viewIndex && v.kind === "cutout" ? "bg-panel" : ""
                  }`}
                  style={{ imageRendering: "pixelated" }}
                />
                {v.label}
              </button>
            ))}
          </div>
        )}

        <div
          key={channel}
          className={`animate-fadeIn relative flex flex-1 flex-col px-3 py-3 tv:overflow-y-auto tv-wide:px-7 tv-wide:py-5 tv-low:py-2 tv-short:px-3 tv-short:py-1.5`}
        >
          <p className="hidden font-term text-xl leading-none text-menuRed tv:mt-auto tv:block tv-low:text-base tv-short:hidden">
            {onAir}
          </p>
          <h1 className="font-logo text-[22px] leading-none tv:mt-2 tv:text-[clamp(17px,min(2.9vw,5vh),42px)] tv-short:text-[17px]">
            {selling ? product.name : next.name}
          </h1>
          <p className="mt-1.5 max-w-[36ch] font-term text-lg phone-low:text-base leading-[1.05] tv-wide:text-2xl tv-low:mt-1 tv-low:text-xl tv-short:hidden">
            {selling ? product.pitch : next.pitch}
          </p>

          {selling ? (
            <>
              <div
                ref={keypad}
                role="group"
                aria-label={copy.pickSize}
                tabIndex={-1}
                className="mt-3 grid grid-cols-6 gap-1 outline-offset-4 tv-wide:mt-5 tv-wide:gap-2 tv-low:mt-2.5 tv-short:mt-1.5 tv-short:gap-1"
              >
                {product.sizes.map(({ size: n, stock }) => (
                  <button
                    key={n}
                    type="button"
                    disabled={stock === 0}
                    onClick={() => setSize(n)}
                    aria-pressed={n === size}
                    aria-label={
                      stock === 0 ? `Talla ${n}, ${copy.soldOut}` : `Talla ${n}`
                    }
                    className={`h-11 font-pixel text-[11px] tv-wide:text-[13px] ${
                      n === size
                        ? "bevel-in bg-void text-bone"
                        : stock === 0
                          ? "cursor-not-allowed text-black/40 line-through"
                          : "bevel-out hover:brightness-105"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <div className="mt-1 flex items-center justify-between gap-3 font-term text-lg leading-none tv:mb-auto tv-wide:mt-2 tv-wide:text-xl tv-low:mt-0 tv-low:text-lg tv-short:mt-0 tv-short:text-base">
                <p aria-live="polite">
                  {product.showStock ? stockNote : product.payment}
                </p>
                <a
                  href={questionLink(via)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center underline underline-offset-4"
                >
                  {copy.question}
                </a>
              </div>
            </>
          ) : (
            <div className="tv:mb-auto" />
          )}
        </div>

        {/* Action + channel switch, pinned to the bottom of the screen so the
            button is always visible, even on the smallest phones. */}
        <div className="sticky bottom-0 z-20 shrink-0 tv:static">
          {!selling ? (
            <a
              href={waitlistLink(via)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${ctaClass} bg-menuGreen text-white hover:brightness-110`}
            >
              {next.cta}
            </a>
          ) : size === null ? (
            <button
              type="button"
              onClick={() => keypad.current?.focus()}
              className={`${ctaClass} bg-menuOrange text-void`}
            >
              {copy.ctaIdle}
            </button>
          ) : (
            <a
              href={orderLink(size, via)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${ctaClass} bg-menuGreen text-white hover:brightness-110`}
            >
              Pedir {size} por WhatsApp
            </a>
          )}

          <div className="flex items-stretch bg-void text-bone">
            <button
              type="button"
              onClick={() => setChannel(selling ? "next" : "product")}
              className="min-h-[44px] shrink-0 border-r border-line px-3 font-pixel text-[10px] hover:bg-ash"
              aria-label={`Cambiar a ${selling ? next.name : product.name}`}
            >
              {selling ? next.channel : product.channel} ›
            </button>
            <div
              aria-hidden
              className="flex flex-1 items-center overflow-hidden"
            >
              <div className="animate-crawl flex shrink-0 whitespace-nowrap font-term text-lg">
                {[0, 1].map((copyIndex) => (
                  <span key={copyIndex}>
                    {product.ticker.map((t) => (
                      <span key={t} className="px-4">
                        {t} <span className="pl-7 text-menuOrange">†</span>
                      </span>
                    ))}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
