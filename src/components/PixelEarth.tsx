// Globo terráqueo pixelado, decorativo — esquina superior izquierda de las
// pantallas tipo "espacio" (videos / about). Dibujado a mano como grilla de
// píxeles (SVG), original, sin assets externos.

interface PixelEarthProps {
  className?: string;
}

// Mapa 12x12: 0 vacío, 1 océano (azul), 2 tierra (verde).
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
