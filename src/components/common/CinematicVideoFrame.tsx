import { useEffect, useRef, useState } from 'react';

interface CinematicVideoFrameProps {
  src: string;
  poster: string;
  title: string;
  subtitle?: string;
  badge?: string;
  aspectClass?: string;
  className?: string;
}

export function CinematicVideoFrame({
  src,
  poster,
  title,
  subtitle,
  badge,
  aspectClass = 'aspect-[9/16]',
  className = ''
}: CinematicVideoFrameProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || hasError) return;

    // Guarantee muted state on the DOM node so every browser allows silent autoplay
    el.muted = true;
    el.defaultMuted = true;
    el.playsInline = true;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const playPromise = el.play();
            if (playPromise !== undefined) {
              playPromise.catch(() => {
                // Retry once softly if browser throttled initial frame
              });
            }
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
    <div
      className={`group relative overflow-hidden rounded-3xl border border-[#C5A059]/30 bg-[#171411] shadow-[0_28px_70px_rgba(0,0,0,0.6)] will-change-transform ${aspectClass} ${className}`}
    >
      {/* Fallback poster always sits behind the video */}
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
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      )}

      {/* Subtle dark vignette for crisp text readability */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100E]/90 via-[#12100E]/15 to-transparent"
        aria-hidden="true"
      />

      {/* Corner Kaleen hairlines */}
      <span className="pointer-events-none absolute left-4 top-4 h-5 w-5 border-l border-t border-[#C5A059]/50" />
      <span className="pointer-events-none absolute right-4 top-4 h-5 w-5 border-r border-t border-[#C5A059]/50" />

      {/* Clean caption only — zero buttons */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6">
        {badge && (
          <span className="mb-2 inline-flex rounded-full border border-[#C5A059]/45 bg-[#12100E]/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A059] backdrop-blur-md">
            {badge}
          </span>
        )}
        <h3 className="font-serif text-xl font-semibold text-[#F7F1E5] sm:text-2xl">{title}</h3>
        {subtitle && <p className="mt-1 text-xs text-[#F7F1E5]/75 sm:text-sm">{subtitle}</p>}
      </div>
    </div>
  );
}
