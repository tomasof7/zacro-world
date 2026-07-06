"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import CRTFrame from "./CRTFrame";
import { brandName, heroContent, enterTransitionVideo } from "@/data/siteContent";

// Enter screen (route "/"). A light, powered-on console screen inside the TV:
// retro wordmark, blinking "› PRESS START" and a copyright line. Any key or
// click plays the full-screen horse animation, then navigates to /home.

type Stage = "idle" | "playing";

// Fallback in case `onEnded` never fires (blocked autoplay, etc.) — slightly
// longer than the clip's real duration (~1.3s).
const NAVIGATE_FALLBACK_MS = 1800;

export default function EnterScreen() {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>("idle");
  const started = useRef(false);
  const fallbackTimer = useRef<number | undefined>(undefined);
  const { enter } = heroContent;

  const goHome = useCallback(() => {
    router.push("/home");
  }, [router]);

  // The guard lives in a ref (not in `stage`) on purpose. If `handleEnter`
  // depended on `stage`, it would change identity as soon as the sequence
  // starts and the effect below would re-register it.
  const handleEnter = useCallback(() => {
    if (started.current) return;
    started.current = true;
    setStage("playing");
    fallbackTimer.current = window.setTimeout(goHome, NAVIGATE_FALLBACK_MS);
  }, [goHome]);

  useEffect(() => {
    window.addEventListener("keydown", handleEnter);
    return () => {
      window.removeEventListener("keydown", handleEnter);
      window.clearTimeout(fallbackTimer.current);
    };
  }, [handleEnter]);

  return (
    <CRTFrame screenTone="light">
      <button
        type="button"
        onClick={handleEnter}
        aria-label={enter.prompt}
        className="relative flex h-full w-full cursor-pointer flex-col items-center justify-center overflow-hidden bg-panel px-6 text-center text-void"
      >
        <div aria-hidden className="noise pointer-events-none absolute inset-0 z-0 opacity-[0.05]" />
        <div aria-hidden className="scanlines-light pointer-events-none absolute inset-0 z-0 opacity-60" />

        <div className="relative z-10 animate-blockIn">
          <h1
            className="animate-flicker font-logo text-[15vw] uppercase leading-none tracking-wide text-void sm:text-[12vw] lg:text-[9vw]"
            style={{
              textShadow:
                "3px 3px 0 rgba(5,5,5,0.16), 6px 6px 0 rgba(5,5,5,0.10), 9px 9px 0 rgba(5,5,5,0.06)",
            }}
          >
            {brandName}
          </h1>

          <div className="mt-12 flex items-center justify-center gap-3 font-pixel text-[13px] uppercase text-void sm:mt-16 sm:text-lg">
            <span className="animate-blink">›</span>
            {enter.prompt}
          </div>

          <p className="mt-20 font-pixel text-[8px] uppercase text-void/70 sm:text-[10px]">
            {enter.copyright}
          </p>
        </div>
      </button>

      {/* Transition: the horse covers the whole screen, then navigates to /home. */}
      {stage === "playing" && (
        <video
          aria-hidden
          className="pointer-events-none absolute inset-0 z-40 h-full w-full bg-void object-cover"
          src={enterTransitionVideo.src}
          autoPlay
          muted
          playsInline
          onEnded={goHome}
        />
      )}
    </CRTFrame>
  );
}
