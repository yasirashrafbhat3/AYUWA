import {
  ChinarLeaf,
  HimalayanSilhouette,
  PaisleyMotif,
  PinjrakariLattice,
  SaffronFlower,
  SamovarIllustration,
  ShikaraIllustration
} from './KashmiriArtLibrary';
import { useHeritageTheme, type KashmiriSeason } from './HeritageThemeProvider';

const SEASONS: { id: KashmiriSeason; label: string }[] = [
  { id: 'saffron-harvest', label: 'Saffron' },
  { id: 'autumn', label: 'Autumn' },
  { id: 'spring', label: 'Spring' },
  { id: 'summer', label: 'Summer' },
  { id: 'winter', label: 'Winter' },
  { id: 'eid', label: 'Eid' }
];

export function HeritageShowcaseStrip() {
  const { season, setSeason } = useHeritageTheme();

  return (
    <section className="heritage-section border-y border-ayuwa-gold/15 bg-[#12100E] py-16">
      <div className="heritage-content mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5A059]">
              Artisanal Motifs · Interactive Edition
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#F7F1E5] sm:text-4xl">
              Signatures of Kashmir
            </h2>
          </div>

          {/* Live Seasonal Theme Switcher (changes the SeasonalLogo across the site) */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[10px] uppercase tracking-[0.2em] text-[#C5A059]/80">
              Season:
            </span>
            {SEASONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSeason(item.id)}
                className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-all ${
                  season === item.id
                    ? 'border-[#C5A059] bg-[#C5A059] text-[#12100E]'
                    : 'border-white/15 bg-white/[0.03] text-[#F7F1E5]/75 hover:border-[#C5A059]/60 hover:text-[#C5A059]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Handcrafted SVG Craft Tiles */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { name: 'Chinar', sub: 'Platanus orientalis', icon: <ChinarLeaf className="h-14 w-14" /> },
            { name: 'Mongra', sub: 'Pampore Crocus', icon: <SaffronFlower className="h-14 w-14" /> },
            { name: 'Samovar', sub: 'Copper Vessel', icon: <SamovarIllustration className="h-14 w-12" /> },
            { name: 'Shikara', sub: 'Dal Lake', icon: <ShikaraIllustration className="h-12 w-24" /> },
            { name: 'Pinjrakari', sub: 'Lattice Craft', icon: <PinjrakariLattice className="h-14 w-14" /> },
            { name: 'Kani Paisley', sub: 'Loom Motif', icon: <PaisleyMotif className="h-14 w-14" /> }
          ].map((craft) => (
            <div
              key={craft.name}
              className="group relative flex flex-col items-center justify-center rounded-2xl border border-[#C5A059]/20 bg-white/[0.02] p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A059]/60 hover:bg-[#C5A059]/[0.05]"
            >
              <div className="flex h-16 items-center justify-center transition-transform duration-300 group-hover:scale-110">
                {craft.icon}
              </div>
              <p className="mt-3 font-serif text-sm font-semibold text-[#F7F1E5]">{craft.name}</p>
              <p className="mt-0.5 text-[10px] tracking-wide text-[#C5A059]/75">{craft.sub}</p>
            </div>
          ))}
        </div>

        {/* Minimal Himalayan Horizon */}
        <div className="mt-10 opacity-75">
          <HimalayanSilhouette className="mx-auto h-16 w-full max-w-4xl" />
        </div>
      </div>
    </section>
  );
}
