import type { ArchiveItem as ArchiveItemType } from "@/data/siteContent";
import ArchiveItem from "./ArchiveItem";

// Grilla de archivo tipo collage. Mobile: 1 columna. Desktop: rejilla de 12
// columnas donde cada pieza ocupa distinto ancho/alto (item.span), generando
// tensión visual y espacios irregulares en lugar de una cuadrícula perfecta.

interface ArchiveGridProps {
  items: ArchiveItemType[];
}

export default function ArchiveGrid({ items }: ArchiveGridProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:auto-rows-[13rem] lg:grid-cols-12">
      {items.map((item) => (
        <ArchiveItem key={item.id} item={item} />
      ))}
    </div>
  );
}
