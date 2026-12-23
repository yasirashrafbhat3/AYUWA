export function SnowBorder({ className = '' }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none relative w-full overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Frosted snow drift SVG ledge */}
      <svg
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
        className="block h-7 w-full sm:h-9"
      >
        <defs>
          <linearGradient id="snowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="65%" stopColor="#E6EEF5" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#C5A059" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <path
          d="M0,0 L1440,0 L1440,14 C1360,26 1280,10 1190,22 C1100,32 1010,12 920,24 C830,34 740,12 650,22 C560,32 470,10 380,22 C290,32 200,12 110,24 C55,30 25,20 0,14 Z"
          fill="url(#snowGrad)"
        />
        <path
          d="M0,0 L1440,0 L1440,8 C1340,18 1240,6 1140,14 C1040,22 940,6 840,14 C740,22 640,8 540,15 C440,22 340,6 240,14 C140,22 60,10 0,8 Z"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />
      </svg>
    </div>
  );
}

const FLAKES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 3.7 + (i % 5) * 2.1) % 100}%`,
  size: i % 4 === 0 ? 5 : i % 2 === 0 ? 3.5 : 2.5,
  duration: `${8 + (i % 7) * 1.8}s`,
  delay: `-${(i * 1.3) % 10}s`,
  opacity: i % 3 === 0 ? 0.75 : 0.45
}));

export function SnowfallOverlay() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          className="ayuwa-snowflake absolute -top-3 rounded-full bg-white"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay
          }}
        />
      ))}
    </div>
  );
}
