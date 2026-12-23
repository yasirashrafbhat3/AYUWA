import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

interface CinematicVideoFrameProps {
  src: string;
  poster: string;
  title: string;
  subtitle?: string;
  badge?: string;
  shopTo?: string;
  shopLabel?: string;
  aspectClass?: string;
  className?: string;
}

export function CinematicVideoFrame({
  src,
  poster,
  title,
  subtitle,
  badge,
  shopTo = '/kitchen',
  shopLabel = 'Shop Now',
  aspectClass = 'aspect-[9/16]',
  className = ''
}: CinematicVideoFrameProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || hasError) return;

    el.muted = true;
    el.defaultMuted = true;
    el.playsInline = true;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.play().catch(() => {});
          } else {
            el.pause();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasError]);

  return (
    <Link
      to={shopTo}
      aria-label={`${shopLabel} — ${title}`}
      className={`group relative block cursor-pointer overflow-hidden rounded-3xl border border-[#C5A059]/30 bg-[#171411] shadow-[0_28px_70px_rgba(0,0,0,0.6)] transition-all duration-500 hover:border-[#C5A059]/75 hover:shadow-[0_32px_80px_rgba(197,160,89,0.16)] will-change-transform ${aspectClass} ${className}`}
    >
      {/* Fallback poster */}
      <img
        src={poster}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {!hasError && (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          onError={() => setHasError(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      )}

      {/* Subtle dark vignette */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100E]/92 via-[#12100E]/15 to-transparent"
        aria-hidden="true"
      />

      {/* Corner Kaleen hairlines */}
      <span className="pointer-events-none absolute left-4 top-4 h-5 w-5 border-l border-t border-[#C5A059]/50 transition-colors duration-300 group-hover:border-[#E6A23C]" />
      <span className="pointer-events-none absolute right-4 top-4 h-5 w-5 border-r border-t border-[#C5A059]/50 transition-colors duration-300 group-hover:border-[#E6A23C]" />

      {/* Center "Shop Now" glass pill revealed on hover/click focus */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        <span className="inline-flex translate-y-2 items-center gap-2 rounded-full border border-[#C5A059]/60 bg-[#12100E]/75 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F7F1E5] backdrop-blur-md transition-transform duration-300 group-hover:translate-y-0">
          <span>{shopLabel}</span>
          <ArrowUpRight className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
        </span>
      </div>

      {/* Bottom caption + subtle Shop Now action */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
        <div>
          {badge && (
            <span className="mb-2 inline-flex rounded-full border border-[#C5A059]/45 bg-[#12100E]/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A059] backdrop-blur-md">
              {badge}
            </span>
          )}
          <h3 className="font-serif text-xl font-semibold text-[#F7F1E5] sm:text-2xl">{title}</h3>
          {subtitle && <p className="mt-1 text-xs text-[#F7F1E5]/75 sm:text-sm">{subtitle}</p>}
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#C5A059] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#12100E] transition-all duration-300 group-hover:bg-[#E6A23C]">
          <span>{shopLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
