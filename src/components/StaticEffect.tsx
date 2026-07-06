import { artistsBackgroundVideo } from "@/data/siteContent";

// Menu background: the same looping video used behind /artists, darkened, plus
// scanlines. Used on /home and in the menu overlay (ScreenNav).

interface StaticEffectProps {
  /** Show the animated sweep line that travels across the screen. */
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
