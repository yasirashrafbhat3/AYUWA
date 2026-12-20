export function KaleenBorder({ className = '' }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none h-2 w-full overflow-hidden opacity-75 ${className}`}
      aria-hidden="true"
    >
      <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 400 10" fill="none">
        <defs>
          <pattern id="ayuKaleenPattern" width="24" height="10" patternUnits="userSpaceOnUse">
            <path d="M0 5 L6 1 L12 5 L6 9 Z" stroke="#C5A059" strokeWidth="0.7" fill="#681F2A" fillOpacity="0.35" />
            <circle cx="18" cy="5" r="1.4" fill="#E6A23C" />
          </pattern>
        </defs>
        <rect width="400" height="10" fill="url(#ayuKaleenPattern)" />
      </svg>
    </div>
  );
}
