import { Clock, MapPin, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

const COUPLETS = [
  {
    id: 'paradise',
    label: 'Firdaus',
    line: 'Agar firdaus bar roo-e-zameen ast,',
    line2: 'Hameen ast-o hameen ast-o hameen ast.',
    meaning: 'If there is a paradise on earth, it is this, it is this, it is this.',
    tag: 'The Valley of Kashmir'
  },
  {
    id: 'hospitality',
    label: 'Mehmaan',
    line: 'Where the brass samovar never goes cold,',
    line2: 'and every guest leaves carrying warmth.',
    meaning: 'True Kashmiri hospitality begins with poured saffron Kahwa and unhurried conversation.',
    tag: 'Srinagar & Pampore'
  },
  {
    id: 'harud',
    label: 'Harud',
    line: 'Beneath crimson Chinar leaves in October,',
    line2: 'purple crocus petals open to the dawn.',
    meaning: 'Harvested by hand before sunrise—every Mongra strand holds a season of patient light.',
    tag: 'Pampore Saffron Season'
  },
  {
    id: 'craft',
    label: 'Karkhana',
    line: 'A loom does not hurry its thread,',
    line2: 'and true craft does not shout its name.',
    meaning: 'Heirloom Pashmina, copper engraving, and walnut wood—quiet beauty made to outlive trends.',
    tag: 'Artisanal Heritage'
  }
];

const SEASONS = [
  {
    name: 'Sonth',
    english: 'Spring',
    months: 'Mar – May',
    note: 'Almond blossoms at Badamwari, cool mountain meltwater, and first green Chinar canopies.'
  },
  {
    name: 'Retkol',
    english: 'Summer',
    months: 'Jun – Aug',
    note: 'Long golden evenings on Dal Lake, lotus stems, and breezy pine shadows above Pahalgam.'
  },
  {
    name: 'Harud',
    english: 'Autumn',
    months: 'Sep – Nov',
    note: 'Amber Chinar carpets and the sacred October dawn harvest of Pampore Mongra saffron.'
  },
  {
    name: 'Wandah',
    english: 'Winter',
    months: 'Dec – Feb',
    note: 'Soft snow on deodar pines, glowing kangris, slow-simmered Wazwan, and steaming saffron Kahwa.'
  }
];

const AROMAS = [
  { name: 'Mongra Saffron', origin: 'Pampore Plateau · 1,600m', note: 'Deep honeyed floral aroma and luminous golden infusion.' },
  { name: 'Koshur Mirch', origin: 'Heirloom Valley Chili', note: 'Rich crimson color with gentle warmth and layered depth.' },
  { name: 'Green Cardamom', origin: 'Whole Pod · Hand-Crushed', note: 'Bright eucalyptus-sweet lift that anchors Kahwa and Yakhni.' },
  { name: 'Wild Fennel', origin: 'Sun-Dried Kashmiri Badiyan', note: 'Soft, aromatic backbone of classic Rogan Josh gravies.' }
];

const KAHWA_STEPS = [
  { step: '01', title: 'Warm the Samovar', desc: 'Spring water rises slowly with cinnamon bark, cloves, and green cardamom.' },
  { step: '02', title: 'Awaken the Saffron', desc: 'Pure Mongra strands unfurl into liquid amber gold.' },
  { step: '03', title: 'Steep Green Tea', desc: 'Delicate Kashmiri leaves release clarity without bitterness.' },
  { step: '04', title: 'Pour Over Almonds', desc: 'Finished with slivered Mamra almonds for quiet warmth.' }
];

export function OriginClockBar() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          }).format(new Date())
        );
      } catch {
        setTime('');
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="border-y border-[#C5A059]/15 bg-[#12100E] py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F7F1E5]/65">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
          <span>Pampore, Kashmir · 34.0085° N</span>
        </span>
        <span className="hidden text-[#C5A059]/80 md:inline">
          “Agar firdaus bar roo-e-zameen ast”
        </span>
        <span className="inline-flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
          <span>Srinagar / Bengaluru {time ? `· ${time} IST` : '· IST'}</span>
        </span>
      </div>
    </div>
  );
}

export function KashmirSoulSection() {
  const [activeCouplet, setActiveCouplet] = useState(0);
  const [activeSeason, setActiveSeason] = useState(2); // Default: Harud (Autumn Saffron)
  const couplet = COUPLETS[activeCouplet];
  const season = SEASONS[activeSeason];

  return (
    <section className="relative overflow-hidden bg-[#171411] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Interactive Poetic Couplet Showcase */}
        <div className="text-center">
          <div className="mb-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C5A059]">
            <Sparkles className="h-3.5 w-3.5 text-[#E6A23C]" aria-hidden="true" />
            <span>The Spirit of the Valley</span>
          </div>

          <div className="mx-auto mt-4 min-h-[150px] max-w-3xl transition-opacity duration-500">
            <p className="font-serif text-3xl font-medium italic leading-snug text-[#F7F1E5] sm:text-4xl lg:text-[2.75rem]">
              “{couplet.line}
              <br className="hidden sm:inline" /> {couplet.line2}”
            </p>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#C5A059]/90 sm:text-base">
              {couplet.meaning}
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-[#F7F1E5]/45">
              {couplet.tag}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {COUPLETS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveCouplet(idx)}
                className={`rounded-full border px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300 ${
                  activeCouplet === idx
                    ? 'border-[#C5A059] bg-[#C5A059] text-[#12100E]'
                    : 'border-[#C5A059]/25 bg-transparent text-[#F7F1E5]/70 hover:border-[#C5A059]/60 hover:text-[#C5A059]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Seasons of Kashmir Interactive Rhythm */}
        <div className="mt-24 border-t border-[#C5A059]/15 pt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5A059]">
                Four Seasons
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-[#F7F1E5] sm:text-4xl">
                The Rhythm of Kashmir
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {SEASONS.map((s, idx) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => setActiveSeason(idx)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                    activeSeason === idx
                      ? 'border-[#C5A059] bg-[#C5A059]/15 text-[#E6A23C]'
                      : 'border-white/15 text-[#F7F1E5]/65 hover:border-[#C5A059]/50 hover:text-[#F7F1E5]'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-[#C5A059]/20 bg-[#12100E] p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#C5A059]">
                  {season.months}
                </p>
                <h4 className="mt-1 font-serif text-3xl font-semibold text-[#F7F1E5] sm:text-4xl">
                  {season.name} <span className="font-normal text-[#F7F1E5]/50">— {season.english}</span>
                </h4>
              </div>
              <p className="max-w-lg text-sm leading-relaxed text-[#F7F1E5]/75 sm:text-base">
                {season.note}
              </p>
            </div>
          </div>
        </div>

        {/* Aromas of a Kashmiri Kitchen */}
        <div className="mt-20">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5A059]">
            Sensory Library · Aromas of Home
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AROMAS.map((aroma) => (
              <div
                key={aroma.name}
                className="group rounded-2xl border border-[#C5A059]/15 bg-[#12100E] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A059]/55"
              >
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059]/80">
                  {aroma.origin}
                </p>
                <h4 className="mt-2 font-serif text-xl font-semibold text-[#F7F1E5]">
                  {aroma.name}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#F7F1E5]/65">
                  {aroma.note}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* The Kahwa Ritual */}
        <div className="mt-20 border-t border-[#C5A059]/15 pt-16">
          <p className="mb-8 text-center text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5A059]">
            The Samovar Ritual
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {KAHWA_STEPS.map((item) => (
              <div key={item.step} className="relative pl-1 border-l border-[#C5A059]/30 pl-5">
                <span className="font-serif text-lg font-semibold text-[#C5A059]">{item.step}</span>
                <h4 className="mt-1 font-serif text-lg font-semibold text-[#F7F1E5]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F7F1E5]/65">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
