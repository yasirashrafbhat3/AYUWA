import { Pause, Play } from 'lucide-react';
import { useRef, useState } from 'react';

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
  aspectClass = 'aspect-[16/10]',
  className = ''
}: CinematicVideoFrameProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hasError, setHasError] = useState(false);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el || hasError) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-3xl border border-[#C5A059]/30 bg-[#171411] shadow-[0_28px_70px_rgba(0,0,0,0.6)] ${aspectClass} ${className}`}
    >
      {/* Fallback poster always sits behind the video */}
      <img
        src={poster}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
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
          preload="metadata"
          onError={() => setHasError(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      )}

      {/* Luxury dark gradient vignette */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100E]/90 via-[#12100E]/20 to-transparent"
        aria-hidden="true"
      />

      {/* Corner Kaleen hairlines */}
      <span className="pointer-events-none absolute left-4 top-4 h-5 w-5 border-l border-t border-[#C5A059]/50" />
      <span className="pointer-events-none absolute right-4 top-4 h-5 w-5 border-r border-t border-[#C5A059]/50" />

      {/* Bottom caption + play/pause control */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
        <div>
          {badge && (
            <span className="mb-2 inline-flex rounded-full border border-[#C5A059]/45 bg-[#12100E]/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A059] backdrop-blur-md">
              {badge}
            </span>
          )}
          <h3 className="font-serif text-xl font-semibold text-[#F7F1E5] sm:text-2xl">{title}</h3>
          {subtitle && <p className="mt-1 text-xs text-[#F7F1E5]/75 sm:text-sm">{subtitle}</p>}
        </div>

        {!hasError && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C5A059]/50 bg-[#12100E]/75 text-[#C5A059] backdrop-blur-md transition-all hover:scale-105 hover:bg-[#C5A059] hover:text-[#12100E]"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
          </button>
        )}
      </div>
    </div>
  );
}
