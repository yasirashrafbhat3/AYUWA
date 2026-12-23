import { ArrowRight, Compass, Flame, Layers, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/common/Reveal';
import { HeritageDivider } from '../components/heritage/HeritageDivider';
import { KaleenBorder } from '../components/heritage/KaleenBorder';
import { ChinarLeaf, HimalayanSilhouette, SaffronFlower } from '../components/heritage/KashmiriArtLibrary';

const PILLARS = [
  {
    icon: Flame,
    title: 'Origin First',
    desc: 'Rooted in the saffron plateaus of Pampore and the artisanal lanes of Srinagar—every ingredient and textile begins at its true source.'
  },
  {
    icon: Layers,
    title: 'Modern Restraint',
    desc: 'No excess, no noise. We translate centuries-old Kashmiri heritage into clean silhouettes, balanced flavor, and disciplined modern design.'
  },
  {
    icon: Compass,
    title: 'Built in Phases',
    desc: 'Launching deliberately with AYUWA Kitchen in Bengaluru, followed by curated divisions in Mongra Saffron, Handloom Pashmina, and Attire.'
  }
];

const TIMELINE = [
  {
    phase: 'Phase 01',
    location: 'Bengaluru · Live Launch',
    title: 'AYUWA Kitchen',
    desc: 'Slow-brewed saffron Kahwa, authentic Kashmiri flavor profiles, and modern everyday bowls crafted for urban Bengaluru.'
  },
  {
    phase: 'Phase 02',
    location: 'Pampore Origin',
    title: 'AYUWA Foods & Pantry',
    desc: 'Direct-harvest A++ Mongra saffron, heirloom Kashmiri spices, dry fruits, and ceremonial Kahwa tins.'
  },
  {
    phase: 'Phase 03',
    location: 'Srinagar Looms',
    title: 'AYUWA Pashmina & Handloom',
    desc: 'Ultra-fine Changthangi fleece woven on traditional wooden looms and finished with quiet Sozni craftsmanship.'
  },
  {
    phase: 'Phase 04',
    location: 'Global Flagship',
    title: 'AYUWA Contemporary Attire',
    desc: 'Minimalist silhouettes carrying Kashmiri textile mastery into a modern everyday wardrobe.'
  }
];

export default function About() {
  return (
    <div className="relative bg-[#12100E] text-[#F7F1E5]">
      <KaleenBorder />

      {/* HERO MANIFESTO */}
      <section className="relative overflow-hidden bg-[#12100E] py-28 sm:py-36">
        <div
          className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(197,160,89,0.28) 0%, transparent 70%)'
          }}
          aria-hidden="true"
        />

        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C5A059]/35 bg-[#C5A059]/10 px-4 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#E6A23C]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5A059]">
              The House of AYUWA
            </span>
          </div>

          <h1 className="font-serif text-5xl font-semibold tracking-tight text-[#F7F1E5] sm:text-6xl lg:text-7xl lg:leading-[1.05]">
            Kashmir, Distilled for <br className="hidden sm:inline" />
            <span className="text-[#C5A059]">a Modern World.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-[#F7F1E5]/75 sm:text-lg">
            Established in 2025, AYUWA is a contemporary Indian consumer house dedicated to carrying
            the rare craft, flavor, and calm luxury of Kashmir into everyday modern life.
          </p>

          <div className="mt-12 flex items-center justify-center gap-8 opacity-75">
            <ChinarLeaf className="h-12 w-12" />
            <SaffronFlower className="h-12 w-12" />
          </div>
        </div>
      </section>

      <HeritageDivider />

      {/* THREE PILLARS */}
      <section className="bg-[#171411] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C5A059]">
                Philosophy
              </p>
              <h2 className="mt-3 font-serif text-4xl font-semibold text-[#F7F1E5] sm:text-5xl">
                Built on Quiet Standards
              </h2>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={i * 80}>
                  <div className="h-full rounded-2xl border border-[#C5A059]/20 bg-[#12100E] p-8 transition-colors duration-300 hover:border-[#C5A059]/60">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A059]/35 bg-[#C5A059]/10 text-[#C5A059]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-6 font-serif text-2xl font-semibold text-[#F7F1E5]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#F7F1E5]/70">{pillar.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PHASED HOUSE ROADMAP */}
      <section className="bg-[#12100E] py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-14 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C5A059]">
                Architecture of the Brand
              </p>
              <h2 className="mt-3 font-serif text-4xl font-semibold text-[#F7F1E5] sm:text-5xl">
                Four Chapters, One Identity
              </h2>
            </div>
          </Reveal>

          <div className="divide-y divide-[#C5A059]/15 border-y border-[#C5A059]/15">
            {TIMELINE.map((item, i) => (
              <Reveal key={item.phase} delay={i * 60}>
                <div className="grid gap-4 py-8 sm:grid-cols-12 sm:items-center">
                  <div className="sm:col-span-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A059]">
                      {item.phase}
                    </p>
                    <p className="mt-1 text-xs text-[#F7F1E5]/55">{item.location}</p>
                  </div>
                  <div className="sm:col-span-4">
                    <h3 className="font-serif text-2xl font-semibold text-[#F7F1E5]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="sm:col-span-5">
                    <p className="text-sm leading-relaxed text-[#F7F1E5]/70">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-center">
            <HimalayanSilhouette className="h-16 w-full max-w-3xl opacity-70" />
            <Link
              to="/kitchen"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#C5A059] px-8 py-4 text-sm font-semibold text-[#12100E] transition-all hover:scale-[1.02] hover:bg-[#E6A23C]"
            >
              <span>Explore AYUWA Kitchen</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <KaleenBorder />
    </div>
  );
}
