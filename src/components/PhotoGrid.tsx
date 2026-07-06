import type { PhotoItem } from "@/data/siteContent";
import PlaceholderMedia from "./PlaceholderMedia";

// Galería editorial tipo collage. En desktop no es una cuadrícula uniforme:
// cada figura toma distinto ancho y algunas se desplazan en vertical para
// generar espacio negativo y ritmo irregular. Mobile: 1 columna vertical.

interface PhotoGridProps {
  items: PhotoItem[];
}

// Patrón de composición (se repite si hay más items). ancho de columna + offset.
const layout = [
  "sm:col-span-4",
  "sm:col-span-2 sm:mt-16",
  "sm:col-span-3",
  "sm:col-span-3 sm:-mt-8",
  "sm:col-span-2 sm:mt-10",
  "sm:col-span-4",
];

export default function PhotoGrid({ items }: PhotoGridProps) {
  return (
    <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-6 sm:gap-y-4">
      {items.map((photo, i) => (
        <figure
          key={photo.id}
          className={`group animate-blockIn ${layout[i % layout.length]}`}
        >
          <PlaceholderMedia media={photo.media} kind="photo" />
          <figcaption className="mt-1 flex items-center justify-between font-term text-sm uppercase tracking-[0.1em]">
            <span className="text-bone transition-colors group-hover:text-menuOrange">
              {photo.caption}
            </span>
            <span className="text-dust">{photo.location}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
