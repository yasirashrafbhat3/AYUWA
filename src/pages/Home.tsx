import { ArrowRight, Flame, Instagram, Mail, Sparkles, UtensilsCrossed } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SmoothScroll } from "../components/common/SmoothScroll";
import { ScrollProgress } from "../components/common/ScrollProgress";
import { WaitlistBar } from "../components/common/WaitlistBar";
import { CinematicVideoFrame } from '../components/common/CinematicVideoFrame';
import { KashmirAtmosphere } from '../components/common/KashmirAtmosphere';
import { ParallaxHero3D } from '../components/common/ParallaxHero3D';
import { HeritageDivider } from '../components/heritage/HeritageDivider';
import { OriginClockBar, KashmirSoulSection } from "../components/heritage/KashmirSoulExperience";
import { HeritageShowcaseStrip } from '../components/heritage/HeritageShowcaseStrip';
import { KaleenBorder } from '../components/heritage/KaleenBorder';
import { KashmiriArch } from '../components/heritage/KashmiriArtLibrary';
import { businessDivisions } from '../data/divisions';

export default function Home() {
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const [heroVideoError, setHeroVideoError] = useState(false);

  useEffect(() => {
    const el = heroVideoRef.current;
    if (!el || heroVideoError) return;
    el.muted = true;
    el.defaultMuted = true;
    el.playsInline = true;
    el.play().catch(() => {});
  }, [heroVideoError]);

  return (
    <div className="relative scroll-smooth bg-[#12100E] text-[#F7F1E5]">
      <SmoothScroll />
      <ScrollProgress />
      <KashmirAtmosphere />

      {/* Top Kaleen hairline */}
      <div className="relative z-30 h-px w-full bg-gradient-to-r from-transparent via-[#C5A059]/35 to-transparent" aria-hidden="true" />

      {/* CHAPTER 1: FULL-BLEED CINEMATIC HERO — AUTO-PLAYING SAFFRON VIDEO, NO BUTTONS */}
      <section className="heritage-section relative flex min-h-[92vh] items-center overflow-hidden bg-[#12100E]">
        <img
          src="/images/kashmir-craft-collage.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-md"
        />
        {!heroVideoError && (
          <video
            ref={heroVideoRef}
            src="/videos/saffron-harvest.mp4"
            poster="/images/kashmir-craft-collage.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            onError={() => setHeroVideoError(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45 will-change-transform"
          />
        )}

        {/* Editorial Spotlights */}
        <div
          className="pointer-events-none absolute -right-24 top-8 h-[620px] w-[620px] rounded-full bg-[#C5A059]/14 blur-[140px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-28 bottom-0 h-[480px] w-[480px] rounded-full bg-[#681F2A]/30 blur-[130px]"
          aria-hidden="true"
        />

        {/* Animated Gold Kashmiri Architectural Arch */}
        <KashmiriArch className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[90%] w-auto -translate-x-1/2 -translate-y-1/2 opacity-40 lg:block" />

        {/* 3D Founder Cutout */}
        <div className="pointer-events-auto absolute inset-y-0 right-0 flex w-full items-end justify-end lg:w-[54%]">
          <ParallaxHero3D
            src="/images/founder-saffron.png"
            alt="AYUWA founder holding AYUWA Premium Kashmiri Saffron"
            className="h-[92%] w-full opacity-95"
          />
        </div>

        {/* Contrast Gradients */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#12100E] via-[#12100E]/82 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100E] via-transparent to-[#12100E]/45"
          aria-hidden="true"
        />

        <div className="heritage-content mx-auto w-full max-w-7xl px-4 py-28 sm:px-6 sm:py-36 lg:px-8 lg:py-44">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 px-4 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#E6A23C]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C5A059]">
                Pampore Origin · Bengaluru Launch
              </span>
            </div>

            <h1 className="font-serif text-5xl font-semibold tracking-tight text-[#F7F1E5] sm:text-6xl lg:text-[5rem] lg:leading-[1.03]">
              Rooted in Kashmir. <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-[#C5A059] via-[#E6A23C] to-[#C5A059] bg-clip-text text-transparent">
                Made for the World.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#F7F1E5]/85 sm:text-lg">
              A contemporary house of Kashmiri cuisine, rare Mongra saffron, handloom Pashmina,
              and artisanal heritage—crafted with restraint, depth, and unmistakable origin.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/kitchen"
                className="inline-flex items-center gap-2 rounded-full bg-[#C5A059] px-8 py-4 text-sm font-semibold text-[#12100E] shadow-[0_0_30px_rgba(197,160,89,0.3)] transition-all hover:scale-[1.02] hover:bg-[#E6A23C]"
              >
                <span>Explore AYUWA Kitchen</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/40 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-[#F7F1E5] backdrop-blur-md transition-colors hover:border-[#C5A059] hover:text-[#C5A059]"
              >
                Our Craft &amp; Origin
              </Link>
            </div>
          </div>
        </div>
      </section>

      <OriginClockBar />

      <HeritageDivider />

      {/* CHAPTER 2: HOUSE OF AYUWA — FOUR DIVISIONS */}
      <section className="heritage-section bg-[#171411] py-24 sm:py-28">
        <div className="heritage-content mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-[#C5A059]">
                House of AYUWA
              </p>
              <h2 className="font-serif text-4xl font-semibold text-[#F7F1E5] sm:text-5xl">
                Four Divisions, One Aesthetic
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#F7F1E5]/65">
              Launching deliberately in phases—beginning with AYUWA Kitchen in North Bengaluru,
              expanding into saffron, handloom Pashmina, and contemporary attire.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {businessDivisions.map((division) => (
              <article
                key={division.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C5A059]/20 bg-[#12100E] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A059]/70 hover:shadow-[0_24px_50px_rgba(0,0,0,0.55)]"
              >
                <span className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r border-t border-[#C5A059]/40 transition-colors group-hover:border-[#E6A23C]" />
                <span className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-[#C5A059]/40 transition-colors group-hover:border-[#E6A23C]" />

                <div>
                  <span className="inline-flex rounded-full border border-[#C5A059]/35 bg-[#C5A059]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
                    {division.status}
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#F7F1E5]">
                    {division.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#E6A23C]/90">{division.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#F7F1E5]/65">{division.desc}</p>
                </div>

                <Link
                  to={division.route}
                  className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C5A059] transition-colors hover:text-[#E6A23C]"
                >
                  <span>{division.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HeritageDivider />

      {/* CHAPTER 3: PORTRAIT REEL FEATURE — KASHMIRI WAZWAN */}
      <section className="heritage-section bg-[#12100E] py-24 sm:py-32">
        <div className="heritage-content mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="flex justify-center lg:col-span-5">
            <CinematicVideoFrame
              src="/videos/kashmiri-wazwan.mp4"
              shopTo="/kitchen"
              shopLabel="Shop Kitchen"
              poster="/images/kashmir-craft-collage.jpg"
              badge="Film 01 · Culinary Heritage"
              title="The Royal Kashmiri Wazwan"
              subtitle="Slow-simmered Rogan Josh, Rista & copper Trami craft"
              aspectClass="aspect-[9/16]"
              className="w-full max-w-[360px]"
            />
          </div>

          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#C5A059]">
              <UtensilsCrossed className="h-4 w-4 text-[#E6A23C]" aria-hidden="true" />
              <span>Phase 1 · Bengaluru</span>
            </div>
            <h2 className="font-serif text-4xl font-semibold text-[#F7F1E5] sm:text-5xl sm:leading-[1.1]">
              Fire, Copper &amp; <span className="text-[#C5A059]">Saffron Steam</span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#F7F1E5]/75 sm:text-base">
              True Wazwan is patience measured in hours—hand-pounded spices, slow-reduced stocks,
              and aromatic Kashmiri chili brought directly to modern Bengaluru kitchens.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-[#C5A059]/30 bg-white/[0.03] px-4 py-1.5 text-xs text-[#F7F1E5]/80">
                Rogan Josh
              </span>
              <span className="rounded-full border border-[#C5A059]/30 bg-white/[0.03] px-4 py-1.5 text-xs text-[#F7F1E5]/80">
                Rista &amp; Yakhni
              </span>
              <span className="rounded-full border border-[#C5A059]/30 bg-white/[0.03] px-4 py-1.5 text-xs text-[#F7F1E5]/80">
                Saffron Kahwa
              </span>
            </div>
            <Link
              to="/kitchen"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#C5A059] px-7 py-3.5 text-sm font-semibold text-[#12100E] transition-all hover:scale-[1.02] hover:bg-[#E6A23C]"
            >
              <span>View Kitchen Vision</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* CHAPTER 4: PORTRAIT REEL FEATURE — KASHMIRI PASHMINA & LOOM */}
      <section className="heritage-section bg-[#171411] py-24 sm:py-32">
        <div className="heritage-content mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#C5A059]">
              <Sparkles className="h-4 w-4 text-[#E6A23C]" aria-hidden="true" />
              <span>Heirloom Textiles</span>
            </div>
            <h2 className="font-serif text-4xl font-semibold text-[#F7F1E5] sm:text-5xl sm:leading-[1.1]">
              Spun by Hand. <span className="text-[#C5A059]">Woven for Generations.</span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#F7F1E5]/75 sm:text-base">
              From ultra-fine Changthangi fleece to rhythmic wooden looms and intricate Sozni
              needlework—every AYUWA Pashmina honors the quiet mastery of Srinagar’s artisans.
            </p>
            <div className="mt-8 grid max-w-md grid-cols-2 gap-4 border-t border-[#C5A059]/20 pt-6">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#C5A059]">14–16μm</p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-[#F7F1E5]/60">Fine Cashmere Fiber</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#C5A059]">100%</p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-[#F7F1E5]/60">Handloom Heritage</p>
              </div>
            </div>
          </div>

          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
            <CinematicVideoFrame
              src="/videos/kashmiri-pashmina.mp4"
              shopTo="/pashmina"
              shopLabel="Shop Pashmina"
              poster="/images/kashmir-craft-collage.jpg"
              badge="Film 02 · Handloom Craft"
              title="Kashmiri Pashmina & Kani Weave"
              subtitle="Wooden looms, fine spinning wheels & Sozni embroidery"
              aspectClass="aspect-[9/16]"
              className="w-full max-w-[360px]"
            />
          </div>
        </div>
      </section>

      <HeritageDivider />

      {/* CHAPTER 5: PORTRAIT TRIPTYCH GALLERY — THREE MOMENTS OF KASHMIR */}
      <section className="heritage-section bg-[#12100E] py-24 sm:py-28">
        <div className="heritage-content mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C5A059]">
                Living Archive
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-[#F7F1E5] sm:text-5xl">
                Moments of the Valley
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#F7F1E5]/65">
              Smooth, button-free 9:16 portrait reels that play automatically as you scroll.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            <CinematicVideoFrame
              src="/videos/saffron-harvest.mp4"
              shopTo="/foods"
              shopLabel="Shop Saffron"
              poster="/images/kashmir-craft-collage.jpg"
              badge="Pampore"
              title="Saffron Harvest"
              subtitle="Autumn dawn in the crocus fields"
              aspectClass="aspect-[9/16]"
            />
            <CinematicVideoFrame
              src="/videos/kahwa-samovar.mp4"
              shopTo="/foods"
              shopLabel="Shop Kahwa"
              poster="/images/kashmir-craft-collage.jpg"
              badge="Hospitality"
              title="Samovar & Kahwa"
              subtitle="Crushed almonds, cardamom & saffron"
              aspectClass="aspect-[9/16]"
            />
            <CinematicVideoFrame
              src="/videos/dal-lake-craft.mp4"
              shopTo="/about"
              shopLabel="Explore Craft"
              poster="/images/kashmir-craft-collage.jpg"
              badge="Srinagar"
              title="Dal Lake & Craft"
              subtitle="Shikara calm & Pinjrakari woodwork"
              aspectClass="aspect-[9/16]"
            />
          </div>
        </div>
      </section>

      {/* CHAPTER 6: INTERACTIVE SIGNATURES & LIVE SEASON SWITCHER */}
      <HeritageShowcaseStrip />

      {/* CHAPTER 7: CRAFT & ORIGIN MANIFESTO */}
      <section className="heritage-section bg-[#12100E] py-24 sm:py-32">
        <div className="heritage-content mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#C5A059]">
              <Flame className="h-4 w-4 text-[#E6A23C]" aria-hidden="true" />
              <span>The Craft of Kashmir</span>
            </div>
            <h2 className="font-serif text-4xl font-semibold text-[#F7F1E5] sm:text-5xl sm:leading-[1.12]">
              Crimson Saffron. <br />
              Chinar Seasons. <br />
              <span className="text-[#C5A059]">Modern Precision.</span>
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-[#F7F1E5]/75 sm:text-base">
              Inspired by Pampore’s saffron fields and autumn Chinar canopies, AYUWA pairs timeless
              Kashmiri ingredients with disciplined execution—from slow-brewed Kahwa and aromatic
              bowls in Bengaluru to hand-selected heirloom harvests.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#C5A059]/20 pt-6">
              <div>
                <p className="font-serif text-3xl font-semibold text-[#C5A059]">A++</p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-[#F7F1E5]/60">Mongra Grade</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-[#C5A059]">4</p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-[#F7F1E5]/60">Brand Divisions</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-[#C5A059]">BLR</p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-[#F7F1E5]/60">Phase 1 Kitchen</p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center overflow-hidden rounded-3xl border border-[#C5A059]/30 bg-gradient-to-b from-white/[0.03] to-transparent p-4 shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
            <ParallaxHero3D
              src="/images/kashmir-craft-collage.jpg"
              alt="AYUWA Kashmiri heritage collage with saffron, chinar leaves, samovar, shikara and carpet"
              className="aspect-[4/4] w-full max-w-md"
            />
          </div>
        </div>
      </section>

      <HeritageDivider />

      <KashmirSoulSection />

      {/* CHAPTER 8: STAY CONNECTED */}
      <section className="heritage-section bg-[#171411] py-28">
        <div className="heritage-content mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-[#C5A059]">
            Stay Connected
          </p>
          <h2 className="font-serif text-4xl font-semibold text-[#F7F1E5] sm:text-5xl">
            Follow the AYUWA Journey
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#F7F1E5]/65 sm:text-base">
            Launch dispatches, seasonal Kashmiri drops, and updates straight from Bengaluru.
          </p>
          <WaitlistBar />
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://www.instagram.com/ayuwa.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#C5A059] px-8 py-4 text-sm font-semibold text-[#12100E] transition-all hover:scale-[1.02] hover:bg-[#E6A23C]"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Follow @ayuwa.in</span>
            </a>
            <a
              href="mailto:ayuwaofficial@gmail.com?subject=AYUWA%20Launch%20Updates"
              className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/35 px-8 py-4 text-sm font-semibold text-[#F7F1E5] transition-colors hover:border-[#C5A059] hover:text-[#C5A059]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>ayuwaofficial@gmail.com</span>
            </a>
          </div>
        </div>
      </section>

      <p className="bg-[#171411] pb-12 text-center font-serif text-sm italic tracking-wide text-[#C5A059]/75">With warmth from Pampore to Bengaluru · Est. 2025</p>
      <KaleenBorder />
    </div>
  );
}
