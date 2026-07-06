import type { ReactNode } from "react";

// EL TELEVISOR. Envuelve TODA la web. Marco físico ZACRO (fotos reales,
// public/frame/): 4 fotos —vertical (celular), ~4:3, ~3:2 y ~16:9— cada una
// con un recorte transparente para la pantalla. Cuál se muestra se decide
// por la PROPORCIÓN del viewport, no por su ancho (ver .tv-box y
// .tv-frame-* en globals.css), así se adapta a cualquier ventana. El
// contenido de cada ruta se ubica dentro del recorte con insets en
// porcentaje —medidos sobre el recorte transparente real de cada imagen,
// heredados vía custom properties— así que queda alineado en cualquier
// tamaño de viewport.

interface CRTFrameProps {
  children: ReactNode;
  /** Color base de la pantalla apagada detrás del contenido. */
  screenTone?: "dark" | "light";
  /** Capa de fondo fija dentro del hueco de pantalla (ej. video), detrás
   *  del contenido con scroll y por debajo de scanlines/viñeta. */
  background?: ReactNode;
}

export default function CRTFrame({
  children,
  screenTone = "dark",
  background,
}: CRTFrameProps) {
  return (
    // Escenario: fondo negro total, el televisor centrado ocupando el viewport.
    <div className="fixed inset-0 flex items-center justify-center bg-black p-2 sm:p-6">
      {/* Caja con el aspect-ratio exacto de cada foto de marco (ver .tv-box en
          globals.css), para que el recorte transparente y los insets de
          abajo coincidan siempre. */}
      <div className="tv-box relative">
        {/* Marco: una foto visible a la vez, elegida por proporción (ver
            .tv-frame-* en globals.css). */}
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

        {/* HUECO de pantalla: contenido ubicado dentro del recorte transparente. */}
        <div
          className={`absolute z-10 overflow-hidden left-[var(--inset-l)] right-[var(--inset-r)] top-[var(--inset-t)] bottom-[var(--inset-b)] ${
            screenTone === "light" ? "bg-panel" : "bg-void"
          }`}
        >
          {/* Fondo fijo (ej. video): no scrollea con el contenido. */}
          {background && (
            <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
              {background}
            </div>
          )}

          {/* Contenido de la ruta, con scroll interno si excede. */}
          <div className="relative z-10 h-full w-full overflow-y-auto overflow-x-hidden">
            {children}
          </div>

          {/* Capas de tubo sobre el contenido (no interceptan clics). */}
          <div
            aria-hidden
            className="scanlines pointer-events-none absolute inset-0 z-20 opacity-70"
          />
          <div
            aria-hidden
            className="tube-vignette pointer-events-none absolute inset-0 z-20"
          />
          {/* Reflejo de vidrio: brillo diagonal muy sutil arriba-izquierda. */}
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
