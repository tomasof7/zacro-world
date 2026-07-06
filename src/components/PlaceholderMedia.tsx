import type { MediaPlaceholder } from "@/data/siteContent";

// Placeholder plano y editorial. Cuando `media.src` exista, renderiza el asset
// real (video o imagen) con object-fit: cover. Mientras tanto: bloque oscuro,
// borde duro de 1px, ruido tenue y una etiqueta pequeña. Sin degradados, sin
// viñeta, sin sombras de app moderna.

interface PlaceholderMediaProps {
  media: MediaPlaceholder;
  kind?: "video" | "photo";
  /** Muestra un barrido tenue (por defecto no, para mantenerlo plano). */
  scanline?: boolean;
  className?: string;
}

// Mapea aspectos comunes a clases fijas de Tailwind (para que el JIT las capte).
const aspectClass: Record<string, string> = {
  "16/9": "aspect-video",
  "9/16": "aspect-[9/16]",
  "4/3": "aspect-[4/3]",
  "3/4": "aspect-[3/4]",
  "4/5": "aspect-[4/5]",
  "2/3": "aspect-[2/3]",
  "1/1": "aspect-square",
};

export default function PlaceholderMedia({
  media,
  kind = "photo",
  scanline = false,
  className = "",
}: PlaceholderMediaProps) {
  const aspect = aspectClass[media.aspect] ?? "aspect-video";
  const hasAsset = Boolean(media.src);

  return (
    <div
      className={`group relative overflow-hidden border border-line bg-ash ${aspect} ${className}`}
    >
      {hasAsset ? (
        kind === "video" ? (
          <video
            className="h-full w-full object-cover"
            src={media.src}
            poster={media.poster}
            muted
            loop
            playsInline
            autoPlay
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="h-full w-full object-cover"
            src={media.src}
            alt={media.label}
          />
        )
      ) : (
        <>
          {/* Ruido plano, sin degradado. */}
          <div className="noise absolute inset-0 opacity-[0.04]" />
          {scanline && (
            <div className="scanlines absolute inset-0 opacity-30" />
          )}

          {/* Marcas de encuadre en las esquinas (tipo visor). */}
          <span className="absolute left-2 top-2 h-3 w-3 border-l border-t border-dust/40" />
          <span className="absolute right-2 top-2 h-3 w-3 border-r border-t border-dust/40" />
          <span className="absolute bottom-2 left-2 h-3 w-3 border-b border-l border-dust/40" />
          <span className="absolute bottom-2 right-2 h-3 w-3 border-b border-r border-dust/40" />

          {/* Play seco (solo contorno) si es video. */}
          {kind === "video" && (
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <span className="block h-0 w-0 border-y-[9px] border-l-[15px] border-y-transparent border-l-dust/60 transition-colors group-hover:border-l-bone" />
            </div>
          )}

          {/* Etiqueta pequeña, esquina inferior. */}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-2.5 py-1.5">
            <span className="font-term text-sm uppercase leading-none tracking-[0.12em] text-dust">
              {media.label}
            </span>
            <span className="hidden font-term text-sm leading-none tracking-[0.12em] text-dust/60 sm:block">
              {media.aspect}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
