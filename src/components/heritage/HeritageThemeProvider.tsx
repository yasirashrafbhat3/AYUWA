import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

export type KashmiriSeason =
  | 'spring'
  | 'summer'
  | 'autumn'
  | 'saffron-harvest'
  | 'winter'
  | 'eid';

interface HeritageThemeContextValue {
  season: KashmiriSeason;
  setSeason: (season: KashmiriSeason) => void;
}

const HeritageThemeContext = createContext<HeritageThemeContextValue | null>(null);

export function detectKashmiriSeason(date = new Date()): KashmiriSeason {
  const month = date.getMonth() + 1; // 1–12
  if (month >= 3 && month <= 4) return 'spring';
  if (month >= 5 && month <= 8) return 'summer';
  if (month === 9) return 'autumn';
  if (month === 10 || month === 11) return 'saffron-harvest';
  return 'winter';
}

export function HeritageThemeProvider({
  initialSeason,
  children
}: {
  initialSeason?: KashmiriSeason;
  children: ReactNode;
}) {
  const [season, setSeason] = useState<KashmiriSeason>(
    () => initialSeason ?? detectKashmiriSeason()
  );
  const value = useMemo(() => ({ season, setSeason }), [season]);

  return (
    <HeritageThemeContext.Provider value={value}>
      <div data-ayuwa-season={season}>{children}</div>
    </HeritageThemeContext.Provider>
  );
}

export function useHeritageTheme() {
  const ctx = useContext(HeritageThemeContext);
  if (!ctx) {
    return {
      season: detectKashmiriSeason(),
      setSeason: () => {}
    };
  }
  return ctx;
}
