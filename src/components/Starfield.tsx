// Starfield: black background with blinking white dots, like an old console's
// space screen. Used behind VIDEOS and ABOUT. Stars are generated from a
// deterministic sequence (same result on server and client) so hydration does
// not break.

interface StarfieldProps {
  count?: number;
  className?: string;
}

// Simple, stable PRNG (mulberry32) for reproducible positions.
function seeded(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function Starfield({ count = 60, className = "" }: StarfieldProps) {
  const rand = seeded(42);
  const stars = Array.from({ length: count }, () => ({
    left: rand() * 100,
    top: rand() * 100,
    size: rand() < 0.85 ? 1 : 2,
    delay: rand() * 3,
  }));

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-void ${className}`}
    >
      {stars.map((s, i) => (
        <span
          key={i}
          className="animate-twinkle absolute bg-bone"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
