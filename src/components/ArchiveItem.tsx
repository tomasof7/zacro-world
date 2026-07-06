import type { ArchiveItem as ArchiveItemType } from "@/data/siteContent";
import PlaceholderMedia from "./PlaceholderMedia";

// Pieza de archivo. Media plana + fila de metadatos monoespaciada bajo el
// bloque (código / categoría / año), tipo entrada de catálogo.

interface ArchiveItemProps {
  item: ArchiveItemType;
}

// Cómo ocupa cada item la grilla densa en desktop (asimetría controlada).
const spanClass: Record<NonNullable<ArchiveItemType["span"]>, string> = {
  sm: "lg:col-span-3 lg:row-span-1",
  md: "lg:col-span-4 lg:row-span-1",
  lg: "lg:col-span-6 lg:row-span-2",
  wide: "lg:col-span-6 lg:row-span-1",
  tall: "lg:col-span-3 lg:row-span-2",
};

export default function ArchiveItem({ item }: ArchiveItemProps) {
  const isVideo =
    item.category === "VIDEO" || item.media.label.includes("VIDEO");

  return (
    <article
      className={`group animate-blockIn flex flex-col ${spanClass[item.span ?? "md"]}`}
    >
      <PlaceholderMedia
        media={item.media}
        kind={isVideo ? "video" : "photo"}
        className="flex-1"
      />
      {/* Fila de catálogo. */}
      <div className="mt-1 flex items-center justify-between gap-3 font-term text-sm uppercase tracking-[0.1em]">
        <span className="truncate text-bone transition-colors group-hover:text-menuOrange">
          {item.title}
        </span>
        <span className="shrink-0 text-dust">
          {item.category}·{item.year}
        </span>
      </div>
      <span className="font-term text-sm uppercase tracking-[0.15em] text-dust/60">
        {item.code}
      </span>
    </article>
  );
}
