import type { MediaPlaceholder } from "@/data/siteContent";

// Flat, editorial placeholder. When `media.src` exists it renders the real
// asset (video or image) with object-fit: cover. Otherwise: dark block, hard
// 1px border, faint noise and a small label. No gradients, vignette or shadows.

interface PlaceholderMediaProps {
  media: MediaPlaceholder;
  kind?: "video" | "photo";
  /** Show a faint scanline sweep (off by default to keep it flat). */
  scanline?: boolean;
  className?: string;
}

// Map common aspects to fixed Tailwind classes so the JIT picks them up.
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
          <div className="noise absolute inset-0 opacity-[0.04]" />
          {scanline && (
            <div className="scanlines absolute inset-0 opacity-30" />
          )}

          {/* Viewfinder corner marks. */}
          <span className="absolute left-2 top-2 h-3 w-3 border-l border-t border-dust/40" />
          <span className="absolute right-2 top-2 h-3 w-3 border-r border-t border-dust/40" />
          <span className="absolute bottom-2 left-2 h-3 w-3 border-b border-l border-dust/40" />
          <span className="absolute bottom-2 right-2 h-3 w-3 border-b border-r border-dust/40" />

          {/* Outline play triangle for video. */}
          {kind === "video" && (
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <span className="block h-0 w-0 border-y-[9px] border-l-[15px] border-y-transparent border-l-dust/60 transition-colors group-hover:border-l-bone" />
            </div>
          )}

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
