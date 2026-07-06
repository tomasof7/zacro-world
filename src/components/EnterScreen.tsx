"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import CRTFrame from "./CRTFrame";
import { brandName, heroContent, enterTransitionVideo } from "@/data/siteContent";

// Pantalla de entrada (ruta "/"). Dentro del televisor, pantalla clara tipo
// consola encendida: wordmark en fuente retro, "› PRESS START" parpadeando,
// copyright abajo. Cualquier tecla / click dispara la animación del caballo
// a pantalla completa y, al terminar, entra a /home.

type Stage = "idle" | "playing";

// Fallback por si `onEnded` no dispara (autoplay bloqueado, etc.) — un poco
// más largo que la duración real del clip (~1.3s).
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

  // Nota: la guarda vive en un ref (no en `stage`) a propósito. Si
  // `handleEnter` dependiera de `stage`, cambiaría de identidad en cuanto
  // arranca la secuencia y el efecto de abajo la volvería a registrar.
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
        {/* Textura de fondo tipo cartucho/título de videojuego retro: grano +
            líneas horizontales muy sutiles sobre el panel claro. */}
        <div aria-hidden className="noise pointer-events-none absolute inset-0 z-0 opacity-[0.05]" />
        <div aria-hidden className="scanlines-light pointer-events-none absolute inset-0 z-0 opacity-60" />

        <div className="relative z-10 animate-blockIn">
          {/* Wordmark retro, grande: sombra en bloque plano (sin blur) tipo
              logo de título de videojuego 16-bit. */}
          <h1
            className="animate-flicker font-logo text-[15vw] uppercase leading-none tracking-wide text-void sm:text-[12vw] lg:text-[9vw]"
            style={{
              textShadow:
                "3px 3px 0 rgba(5,5,5,0.16), 6px 6px 0 rgba(5,5,5,0.10), 9px 9px 0 rgba(5,5,5,0.06)",
            }}
          >
            {brandName}
          </h1>

          {/* PRESS START con cursor. */}
          <div className="mt-12 flex items-center justify-center gap-3 font-pixel text-[13px] uppercase text-void sm:mt-16 sm:text-lg">
            <span className="animate-blink">›</span>
            {enter.prompt}
          </div>

          {/* Copyright. */}
          <p className="mt-20 font-pixel text-[8px] uppercase text-void/70 sm:text-[10px]">
            {enter.copyright}
          </p>
        </div>
      </button>

      {/* Animación de transición: el caballo tapa toda la pantalla y, al
          terminar, navega a /home. */}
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
