export function HeritageDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none mx-auto w-full max-w-5xl px-6 py-4 ${className}`} aria-hidden="true">
      <svg className="kaleen-divider" viewBox="0 0 800 36" fill="none" preserveAspectRatio="xMidYMid meet">
        <path d="M0 18 H340 M460 18 H800" stroke="#C5A059" strokeOpacity="0.4" strokeWidth="1" />
        <path d="M358 18 L372 8 L386 18 L372 28 Z" stroke="#C5A059" strokeWidth="1.1" fill="#681F2A" fillOpacity="0.3" />
        <path d="M414 18 L428 8 L442 18 L428 28 Z" stroke="#C5A059" strokeWidth="1.1" fill="#681F2A" fillOpacity="0.3" />
        <path d="M390 18 L400 4 L410 18 L400 32 Z" stroke="#E6A23C" strokeWidth="1.3" fill="#C5A059" fillOpacity="0.22" />
        <circle cx="400" cy="18" r="2.5" fill="#E6A23C" />
      </svg>
    </div>
  );
}
