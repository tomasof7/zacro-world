import type { ArtistItem } from "@/data/siteContent";

// Tarjeta de artista: la polaroid ya trae el nombre escrito a mano, así que
// se muestra completa (sin recortar ni superponer otra caja de datos encima)
// con una leve inclinación alterna, como polaroids dejadas sobre una mesa.

interface ArtistCardProps {
  artist: ArtistItem;
  tilt?: "left" | "right" | "none";
}

export default function ArtistCard({ artist, tilt = "none" }: ArtistCardProps) {
  const rotateClass =
    tilt === "left" ? "-rotate-2" : tilt === "right" ? "rotate-2" : "";

  return (
    <article
      className={`flex items-center justify-center p-2 transition-transform duration-300 hover:z-10 hover:rotate-0 hover:scale-[1.04] ${rotateClass}`}
    >
      {artist.media.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={artist.media.src}
          alt={artist.name}
          className="w-full max-w-xs drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]"
        />
      ) : (
        <div className="flex aspect-[4/5] w-full max-w-xs items-center justify-center border border-line bg-ash font-pixel text-sm text-bone">
          {artist.name}
        </div>
      )}
    </article>
  );
}
