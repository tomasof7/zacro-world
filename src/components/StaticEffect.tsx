import { artistsBackgroundVideo } from "@/data/siteContent";

// Fondo del menú: el mismo video en loop que se usa detrás de /artists,
// oscurecido, + scanlines. Se usa en /home y en el overlay de menú (ScreenNav).

interface StaticEffectProps {
  /** Muestra la línea de barrido animada que recorre la pantalla. */
  scanline?: boolean;
  className?: string;
}

export default function StaticEffect({
  scanline = true,
  className = "",
}: StaticEffectProps) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <video
        className="h-full w-full object-cover"
        src={artistsBackgroundVideo.src}
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-void/60" />
      <div className="scanlines absolute inset-0 opacity-50" />
      {scanline && (
        <div className="animate-scanline absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-white/[0.06] to-transparent" />
      )}
    </div>
  );
}
