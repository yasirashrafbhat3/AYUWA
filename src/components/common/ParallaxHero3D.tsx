import { useState, type MouseEvent } from 'react';

interface ParallaxHero3DProps {
  src: string;
  alt: string;
  className?: string;
}

export function ParallaxHero3D({ src, alt, className = '' }: ParallaxHero3DProps) {
  const [t, setT] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    setT({ rx: (0.5 - y) * 14, ry: (x - 0.5) * 18, gx: x * 100, gy: y * 100 });
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => setT({ rx: 0, ry: 0, gx: 50, gy: 50 })}
      className={`relative overflow-hidden ${className}`}
      style={{ perspective: '1000px' }}
    >
      <div
        className="h-full w-full transition-transform duration-150 ease-out will-change-transform"
        style={{
          transform: `rotateX(${t.rx}deg) rotateY(${t.ry}deg) scale(1.08)`,
          transformStyle: 'preserve-3d'
        }}
      >
        <img src={src} alt={alt} className="h-full w-full object-cover object-top" />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${t.gx}% ${t.gy}%, rgba(201,164,92,0.32), transparent 55%)`
        }}
        aria-hidden="true"
      />
    </div>
  );
}
