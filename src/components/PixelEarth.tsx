// Decorative pixel globe — top-left corner of the "space" screens (videos /
// about). Hand-drawn as a pixel grid (SVG), no external assets.

interface PixelEarthProps {
  className?: string;
}

// 12x12 map: 0 empty, 1 ocean (blue), 2 land (green).
const MAP = [
  "000011110000",
  "001112211100",
  "011221111210",
  "112211112211",
  "122111221121",
  "112211112212",
  "121122111221",
  "112211122111",
  "011221112110",
  "011122211110",
  "001111112100",
  "000011110000",
];

const COLORS: Record<string, string> = { "1": "#2b5fb0", "2": "#3f8a3a" };

export default function PixelEarth({ className = "" }: PixelEarthProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 12 12"
      className={`h-6 w-6 sm:h-8 sm:w-8 ${className}`}
      shapeRendering="crispEdges"
    >
      {MAP.flatMap((row, y) =>
        row.split("").map((cell, x) =>
          cell === "0" ? null : (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1}
              height={1}
              fill={COLORS[cell]}
            />
          ),
        ),
      )}
    </svg>
  );
}
