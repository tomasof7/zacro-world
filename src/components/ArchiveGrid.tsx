import type { ArchiveItem as ArchiveItemType } from "@/data/siteContent";
import ArchiveItem from "./ArchiveItem";

// Collage archive grid. Mobile: single column. Desktop: 12-column grid where
// each piece spans a different width/height (item.span), creating visual
// tension and irregular gaps instead of a perfect grid.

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
