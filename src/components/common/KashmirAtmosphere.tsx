interface DriftItem {
  type: 'chinar' | 'saffron' | 'mote';
  left: string;
  size: number;
  delay: string;
  duration: string;
  opacity: number;
  blur?: string;
  color: string;
  stroke: string;
  sway: string;
}

const driftItems: DriftItem[] = [
  // Big hero-scale Chinar leaves (realistic autumn burnt-orange, russet, copper, amber)
  { type: 'chinar', left: '2%', size: 118, delay: '0s', duration: '24s', opacity: 0.34, color: 'url(#chinarCopper)', stroke: '#E8B86D', sway: '42px' },
  { type: 'chinar', left: '16%', size: 78, delay: '7s', duration: '21s', opacity: 0.28, color: 'url(#chinarCrimson)', stroke: '#C9A45C', sway: '-36px' },
  { type: 'chinar', left: '34%', size: 132, delay: '13s', duration: '29s', opacity: 0.22, blur: '1px', color: 'url(#chinarGold)', stroke: '#F0D090', sway: '54px' },
  { type: 'chinar', left: '58%', size: 92, delay: '3s', duration: '23s', opacity: 0.30, color: 'url(#chinarCopper)', stroke: '#D4A85C', sway: '-48px' },
  { type: 'chinar', left: '78%', size: 124, delay: '10s', duration: '26s', opacity: 0.32, color: 'url(#chinarCrimson)', stroke: '#E0B060', sway: '38px' },
  { type: 'chinar', left: '90%', size: 84, delay: '16s', duration: '22s', opacity: 0.26, color: 'url(#chinarGold)', stroke: '#C9A45C', sway: '-32px' },

  // Pampore Mongra Saffron strands (deep crimson with golden tip)
  { type: 'saffron', left: '10%', size: 48, delay: '2s', duration: '17s', opacity: 0.45, color: '#9E1B1B', stroke: '#E8C47A', sway: '28px' },
  { type: 'saffron', left: '44%', size: 56, delay: '6s', duration: '19s', opacity: 0.38, color: '#B32424', stroke: '#C9A45C', sway: '-30px' },
  { type: 'saffron', left: '70%', size: 44, delay: '12s', duration: '16s', opacity: 0.42, color: '#8A1515', stroke: '#F0D490', sway: '26px' },
  { type: 'saffron', left: '84%', size: 52, delay: '4s', duration: '18s', opacity: 0.40, color: '#A61E1E', stroke: '#D8B068', sway: '-24px' },

  // Ambient golden saffron dust motes
  { type: 'mote', left: '22%', size: 6, delay: '1s', duration: '14s', opacity: 0.55, color: '#E8C87A', stroke: 'none', sway: '18px' },
  { type: 'mote', left: '50%', size: 8, delay: '5s', duration: '16s', opacity: 0.45, color: '#C9A45C', stroke: 'none', sway: '-22px' },
  { type: 'mote', left: '66%', size: 5, delay: '9s', duration: '13s', opacity: 0.60, color: '#F0D898', stroke: 'none', sway: '16px' },
  { type: 'mote', left: '94%', size: 7, delay: '3s', duration: '15s', opacity: 0.48, color: '#C9A45C', stroke: 'none', sway: '-20px' }
];

function ChinarLeafSVG({ size, color, stroke }: { size: number; color: string; stroke: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      className="drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]"
    >
      {/* Realistic 5-lobed serrated Kashmiri Chinar (Platanus orientalis) silhouette */}
      <path
        d="M60 112 L59 92
           C46 95, 34 89, 25 83 L33 76 L22 72 L30 66 L14 60 L24 54 L12 46 L27 44 L23 36 L37 42
           C39 30, 36 22, 34 17 L44 25 L48 14 L54 27 L60 6 L66 27 L72 14 L76 25 L86 17
           C84 22, 81 30, 83 42 L97 36 L93 44 L108 46 L96 54 L106 60 L90 66 L98 72 L87 76 L95 83
           C86 89, 74 95, 61 92 L60 112 Z"
        fill={color}
        stroke={stroke}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Botanical center & radiating lobe veins */}
      <path
        d="M60 110 L60 12
           M60 88 L22 50
           M60 88 L98 50
           M60 84 L38 22
           M60 84 L82 22
           M60 89 L30 78
           M60 89 L90 78"
        stroke={stroke}
        strokeOpacity="0.65"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function KashmirAtmosphere() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {/* Shared SVG gradients for rich Kashmiri autumn Chinar tones */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="chinarCopper" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D96B27" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#9E3B18" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#4A1A0B" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="chinarCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C8462A" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#7F1D1D" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#3B0F0F" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="chinarGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6B45A" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#B86B24" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#5C2E0E" stopOpacity="0.82" />
          </linearGradient>
        </defs>
      </svg>

      {/* Subtle vertical Kashmiri Sozni / Gold Hairline Frames */}
      <div className="absolute inset-y-0 left-5 hidden w-px bg-gradient-to-b from-transparent via-ayuwa-gold/20 to-transparent lg:block" />
      <div className="absolute inset-y-0 right-5 hidden w-px bg-gradient-to-b from-transparent via-ayuwa-gold/20 to-transparent lg:block" />

      <style>{`
        @keyframes ayuwaChinarFall {
          0% {
            transform: translate3d(0, -18vh, 0) rotateX(0deg) rotateY(0deg) rotateZ(0deg);
            opacity: 0;
          }
          10% {
            opacity: var(--item-opacity, 0.3);
          }
          35% {
            transform: translate3d(var(--sway, 36px), 30vh, 0) rotateX(38deg) rotateY(110deg) rotateZ(70deg);
          }
          70% {
            transform: translate3d(calc(var(--sway, 36px) * -0.7), 72vh, 0) rotateX(-28deg) rotateY(220deg) rotateZ(155deg);
          }
          90% {
            opacity: var(--item-opacity, 0.3);
          }
          100% {
            transform: translate3d(18px, 118vh, 0) rotateX(15deg) rotateY(340deg) rotateZ(245deg);
            opacity: 0;
          }
        }
        .ayuwa-fall-3d {
          position: absolute;
          top: -12%;
          animation-name: ayuwaChinarFall;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          transform-style: preserve-3d;
          will-change: transform, opacity;
        }
      `}</style>

      {driftItems.map((item, idx) => (
        <div
          key={idx}
          className="ayuwa-fall-3d"
          style={{
            left: item.left,
            animationDelay: item.delay,
            animationDuration: item.duration,
            filter: item.blur ? `blur(${item.blur})` : undefined,
            ['--item-opacity' as string]: item.opacity,
            ['--sway' as string]: item.sway
          }}
        >
          {item.type === 'chinar' && (
            <ChinarLeafSVG size={item.size} color={item.color} stroke={item.stroke} />
          )}

          {item.type === 'saffron' && (
            <svg width={item.size} height={item.size} viewBox="0 0 60 60" fill="none">
              <path
                d="M12 52 C20 38, 28 28, 32 8"
                stroke={item.color}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M32 8 C35 6, 38 4, 41 4"
                stroke={item.stroke}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M28 50 C34 38, 36 28, 32 8"
                stroke={item.color}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeOpacity="0.85"
              />
            </svg>
          )}

          {item.type === 'mote' && (
            <div
              className="rounded-full"
              style={{
                width: item.size,
                height: item.size,
                background: item.color,
                boxShadow: `0 0 12px ${item.color}`
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
