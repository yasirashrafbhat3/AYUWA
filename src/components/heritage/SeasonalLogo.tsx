import {
  AlmondBlossom,
  ChinarLeaf,
  SaffronFlower,
  SaffronStrands,
  ShikaraIllustration
} from './KashmiriArtLibrary';
import { useHeritageTheme, type KashmiriSeason } from './HeritageThemeProvider';

interface SeasonalLogoProps {
  seasonOverride?: KashmiriSeason;
  logoSrc?: string;
  className?: string;
}

export function SeasonalLogo({
  seasonOverride,
  logoSrc = '/images/ayuwa-logo.svg',
  className = ''
}: SeasonalLogoProps) {
  const { season: contextSeason } = useHeritageTheme();
  const season = seasonOverride ?? contextSeason;

  return (
    <span className={`relative inline-flex items-center gap-2 ${className}`}>
      <img src={logoSrc} alt="AYUWA" className="h-7 w-auto" />
      <span className="font-serif text-lg font-semibold tracking-[0.18em] text-[#F7F1E5]">
        AYUWA
      </span>

      <span className="seasonal-logo-ornament pointer-events-none inline-flex items-center" aria-hidden="true">
        {season === 'spring' && <AlmondBlossom className="h-5 w-5" />}
        {season === 'summer' && <ShikaraIllustration className="h-5 w-10" />}
        {season === 'autumn' && <ChinarLeaf className="h-5 w-5" />}
        {season === 'saffron-harvest' && (
          <span className="inline-flex items-center -space-x-1">
            <SaffronFlower className="h-5 w-5" />
            <SaffronStrands className="h-4 w-5" />
          </span>
        )}
        {season === 'winter' && (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
            <path d="M12 2V22M2 12H22M5 5L19 19M19 5L5 19" stroke="#C5A059" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        )}
        {season === 'eid' && (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
            <path d="M16 4A8 8 0 1 0 16 20A6 6 0 1 1 16 4Z" fill="#E6A23C" stroke="#C5A059" strokeWidth="0.6" />
          </svg>
        )}
      </span>
    </span>
  );
}
