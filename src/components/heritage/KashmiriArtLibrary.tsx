import type { SVGProps } from 'react';

type ArtProps = SVGProps<SVGSVGElement>;

export function ChinarLeaf({ className = '', ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className} {...props}>
      <defs>
        <linearGradient id="ayuChinarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B94C28" />
          <stop offset="55%" stopColor="#681F2A" />
          <stop offset="100%" stopColor="#3B1118" />
        </linearGradient>
      </defs>
      <path
        d="M60 112 L59 92 C46 95, 34 89, 25 83 L33 76 L22 72 L30 66 L14 60 L24 54 L12 46 L27 44 L23 36 L37 42 C39 30, 36 22, 34 17 L44 25 L48 14 L54 27 L60 6 L66 27 L72 14 L76 25 L86 17 C84 22, 81 30, 83 42 L97 36 L93 44 L108 46 L96 54 L106 60 L90 66 L98 72 L87 76 L95 83 C86 89, 74 95, 61 92 L60 112 Z"
        fill="url(#ayuChinarGrad)"
        stroke="#C5A059"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M60 110 L60 12 M60 88 L22 50 M60 88 L98 50 M60 84 L38 22 M60 84 L82 22 M60 89 L30 78 M60 89 L90 78"
        stroke="#E6A23C"
        strokeOpacity="0.6"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SaffronFlower({ className = '', ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className} {...props}>
      <defs>
        <radialGradient id="ayuCrocusPetal" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#A67AC4" />
          <stop offset="60%" stopColor="#80549B" />
          <stop offset="100%" stopColor="#462859" />
        </radialGradient>
      </defs>
      {/* Petals */}
      <path d="M60 92 C42 74, 34 46, 60 16 C86 46, 78 74, 60 92 Z" fill="url(#ayuCrocusPetal)" fillOpacity="0.9" stroke="#C5A059" strokeWidth="0.9" />
      <path d="M60 92 C36 84, 18 64, 20 34 C44 40, 56 62, 60 92 Z" fill="url(#ayuCrocusPetal)" fillOpacity="0.82" stroke="#C5A059" strokeWidth="0.9" />
      <path d="M60 92 C84 84, 102 64, 100 34 C76 40, 64 62, 60 92 Z" fill="url(#ayuCrocusPetal)" fillOpacity="0.82" stroke="#C5A059" strokeWidth="0.9" />
      {/* Crimson Stigmas (Mongra saffron threads) */}
      <path d="M60 86 C56 68, 48 54, 42 40" stroke="#B91C1C" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M60 86 C60 66, 60 50, 60 32" stroke="#991B1B" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M60 86 C64 68, 72 54, 78 40" stroke="#B91C1C" strokeWidth="2.4" strokeLinecap="round" />
      {/* Golden stamens */}
      <circle cx="42" cy="40" r="2.2" fill="#E6A23C" />
      <circle cx="60" cy="32" r="2.4" fill="#E6A23C" />
      <circle cx="78" cy="40" r="2.2" fill="#E6A23C" />
      {/* Green calyx & stem */}
      <path d="M60 90 L60 114 M54 92 C48 100, 44 106, 40 112 M66 92 C72 100, 76 106, 80 112" stroke="#294A3A" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function SaffronStrands({ className = '', ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 80 60" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M12 48 C24 34, 34 22, 42 10" stroke="#681F2A" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M42 10 C46 7, 50 6, 54 6" stroke="#E6A23C" strokeWidth="2" strokeLinecap="round" />
      <path d="M26 52 C38 38, 46 26, 58 14" stroke="#B94C28" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M58 14 C62 12, 66 11, 70 12" stroke="#C5A059" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function PaisleyMotif({ className = '', ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M32 8 C46 16, 52 34, 42 48 C34 58, 18 54, 16 40 C14 26, 28 24, 32 8 Z"
        stroke="#C5A059"
        strokeWidth="1.3"
        fill="#681F2A"
        fillOpacity="0.22"
      />
      <circle cx="30" cy="39" r="5" stroke="#E6A23C" strokeWidth="1" fill="none" />
      <circle cx="30" cy="39" r="1.8" fill="#C5A059" />
    </svg>
  );
}

export function PinjrakariLattice({ className = '', ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M40 4 L76 40 L40 76 L4 40 Z" stroke="#C5A059" strokeWidth="1" strokeOpacity="0.6" />
      <path d="M40 16 L64 40 L40 64 L16 40 Z" stroke="#E6A23C" strokeWidth="0.9" strokeOpacity="0.5" />
      <path d="M4 4 L76 76 M76 4 L4 76" stroke="#C5A059" strokeWidth="0.6" strokeOpacity="0.35" />
      <rect x="28" y="28" width="24" height="24" stroke="#C5A059" strokeWidth="0.9" strokeOpacity="0.5" />
    </svg>
  );
}

export function SamovarIllustration({ className = '', ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 96 120" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M36 18 H60 L56 28 H40 Z" stroke="#C5A059" strokeWidth="1.4" fill="#B94C28" fillOpacity="0.22" />
      <path d="M32 32 C20 48, 22 72, 34 86 H62 C74 72, 76 48, 64 32 Z" stroke="#C5A059" strokeWidth="1.4" fill="#B94C28" fillOpacity="0.28" />
      <path d="M26 46 C14 48, 12 62, 24 68 M70 46 C82 48, 84 62, 72 68" stroke="#E6A23C" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M40 86 L34 104 H62 L56 86" stroke="#C5A059" strokeWidth="1.4" />
      <path d="M48 6 V18" stroke="#C5A059" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="48" cy="58" r="7" stroke="#E6A23C" strokeWidth="1" strokeDasharray="2 2" />
    </svg>
  );
}

export function ShikaraIllustration({ className = '', ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 180 72" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M10 48 C48 60, 132 60, 170 44 L156 54 H26 Z" stroke="#C5A059" strokeWidth="1.4" fill="#681F2A" fillOpacity="0.35" />
      <path d="M58 46 L64 26 H116 L122 46" stroke="#C5A059" strokeWidth="1.2" />
      <path d="M56 26 Q90 10 124 26" stroke="#E6A23C" strokeWidth="1.4" fill="#C5A059" fillOpacity="0.18" />
      <path d="M8 62 Q48 56 90 62 T172 62" stroke="#C5A059" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

export function HimalayanSilhouette({ className = '', ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 360 80" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M0 78 L58 34 L106 58 L178 14 L242 52 L292 26 L360 78"
        stroke="#C5A059"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        fill="#294A3A"
        fillOpacity="0.12"
      />
      <path
        d="M178 14 L198 34 L182 32 L170 38 L158 32 Z"
        fill="#F7F1E5"
        fillOpacity="0.18"
      />
    </svg>
  );
}

export function AlmondBlossom({ className = '', ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="32" cy="18" r="9" fill="#F7F1E5" fillOpacity="0.88" stroke="#C5A059" strokeWidth="0.8" />
      <circle cx="46" cy="28" r="9" fill="#F7F1E5" fillOpacity="0.88" stroke="#C5A059" strokeWidth="0.8" />
      <circle cx="40" cy="45" r="9" fill="#F7F1E5" fillOpacity="0.88" stroke="#C5A059" strokeWidth="0.8" />
      <circle cx="24" cy="45" r="9" fill="#F7F1E5" fillOpacity="0.88" stroke="#C5A059" strokeWidth="0.8" />
      <circle cx="18" cy="28" r="9" fill="#F7F1E5" fillOpacity="0.88" stroke="#C5A059" strokeWidth="0.8" />
      <circle cx="32" cy="32" r="5" fill="#E6A23C" />
    </svg>
  );
}

export function KashmiriArch({ className = '', ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 320 180" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        className="gold-line-draw"
        d="M16 176 V92 C16 44, 96 34, 160 8 C224 34, 304 44, 304 92 V176"
        stroke="#C5A059"
        strokeWidth="1.2"
        strokeOpacity="0.55"
      />
      <path
        d="M28 176 V96 C28 54, 102 44, 160 22 C218 44, 292 54, 292 96 V176"
        stroke="#E6A23C"
        strokeWidth="0.8"
        strokeOpacity="0.32"
        strokeDasharray="4 4"
      />
    </svg>
  );
}
