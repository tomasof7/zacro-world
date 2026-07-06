import type { ReactNode } from "react";

// The TV. Wraps the entire site. Four real frame photos (public/frame/) —
// vertical, ~4:3, ~3:2 and ~16:9 — each with a transparent screen cutout. The
// visible one is chosen by viewport aspect ratio, not width (see .tv-box and
// .tv-frame-* in globals.css). Route content is positioned inside the cutout
// via percentage insets inherited through CSS custom properties.

interface CRTFrameProps {
  children: ReactNode;
  /** Base tone of the powered-off screen behind the content. */
  screenTone?: "dark" | "light";
  /** Fixed background layer inside the screen cutout (e.g. a video), behind
   *  the scrolling content and below the scanlines/vignette. */
  background?: ReactNode;
}

export default function CRTFrame({
  children,
  screenTone = "dark",
  background,
}: CRTFrameProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black p-2 sm:p-6">
      {/* Box matches each frame photo's aspect ratio (see .tv-box) so the
          cutout and insets always line up. */}
      <div className="tv-box relative">
        {/* One frame photo visible at a time, chosen by aspect ratio. */}
        <img
          src="/frame/frame-mobile.png"
          alt=""
          aria-hidden
          className="tv-frame-mobile pointer-events-none absolute inset-0 z-20 h-full w-full select-none"
        />
        <img
          src="/frame/frame-desktop.png"
          alt=""
          aria-hidden
          className="tv-frame-medium pointer-events-none absolute inset-0 z-20 h-full w-full select-none"
        />
        <img
          src="/frame/frame-desktop-mid.png"
          alt=""
          aria-hidden
          className="tv-frame-mid pointer-events-none absolute inset-0 z-20 h-full w-full select-none"
        />
        <img
          src="/frame/frame-desktop-wide.png"
          alt=""
          aria-hidden
          className="tv-frame-wide pointer-events-none absolute inset-0 z-20 h-full w-full select-none"
        />

        {/* Screen cutout: content placed inside the transparent area. */}
        <div
          className={`absolute z-10 overflow-hidden left-[var(--inset-l)] right-[var(--inset-r)] top-[var(--inset-t)] bottom-[var(--inset-b)] ${
            screenTone === "light" ? "bg-panel" : "bg-void"
          }`}
        >
          {/* Fixed background (e.g. video): does not scroll with the content. */}
          {background && (
            <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
              {background}
            </div>
          )}

          {/* Route content, with internal scroll when it overflows. */}
          <div className="relative z-10 h-full w-full overflow-y-auto overflow-x-hidden">
            {children}
          </div>

          {/* Tube layers over the content (do not intercept clicks). */}
          <div
            aria-hidden
            className="scanlines pointer-events-none absolute inset-0 z-20 opacity-70"
          />
          <div
            aria-hidden
            className="tube-vignette pointer-events-none absolute inset-0 z-20"
          />
          {/* Glass reflection: subtle diagonal top-left highlight. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 40%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
