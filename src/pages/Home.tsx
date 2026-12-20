import { ArrowRight, Flame, Instagram, Mail, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { KashmirAtmosphere } from '../components/common/KashmirAtmosphere';
import { ParallaxHero3D } from '../components/common/ParallaxHero3D';
import { businessDivisions } from '../data/divisions';

export default function Home() {
  return (
    <div className="relative bg-ayuwa-black text-ayuwa-ivory">
      {/* Falling Chinar Leaves & Kashmiri Saffron Strands */}
      <KashmirAtmosphere />

      {/* Hero with Live 3D Founder Cutout */}
      <section className="relative overflow-hidden border-b border-ayuwa-gold/15 bg-ayuwa-black">
        {/* Ambient Gold & Saffron Glow */}
        <div
          className="pointer-events-none absolute -right-24 top-10 h-[520px] w-[520px] rounded-full bg-ayuwa-gold/10 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-32 bottom-0 h-[380px] w-[380px] rounded-full bg-[#7A1E1E]/15 blur-[110px]"
          aria-hidden="true"
        />

        {/* Subtle Vertical Gold Editorial Line */}
        <div
          className="pointer-events-none absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-ayuwa-gold/25 to-transparent lg:block"
          aria-hidden="true"
        />

        {/* 3D Transparent Founder Portrait */}
        <div className="pointer-events-auto absolute inset-y-0 right-0 flex w-full items-end justify-end lg:w-[56%]">
          <ParallaxHero3D
            src="/images/founder-saffron.png"
            alt="AYUWA founder holding AYUWA Premium Kashmiri Saffron"
            className="h-[92%] w-full opacity-95"
          />
        </div>

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ayuwa-black via-ayuwa-black/80 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ayuwa-black via-transparent to-ayuwa-black/30"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-ayuwa-gold/30 bg-ayuwa-gold/5 px-4 py-1.5 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-ayuwa-gold" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ayuwa-gold">
                Pampore Origin · Bengaluru Launch
              </span>
            </div>

            <h1 className="font-serif text-5xl font-semibold tracking-tight text-ayuwa-ivory sm:text-6xl lg:text-[4.5rem] lg:leading-[1.05]">
              Rooted in Kashmir. <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-ayuwa-gold via-[#E8CC8C] to-ayuwa-gold bg-clip-text text-transparent">
                Made for the World.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ayuwa-ivory/80 sm:text-lg">
              A contemporary house of Kashmiri cuisine, rare Mongra saffron, and artisanal heritage—crafted
              with restraint, depth, and unmistakable origin.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/kitchen"
                className="inline-flex items-center gap-2 rounded-full bg-ayuwa-gold px-8 py-3.5 text-sm font-semibold text-ayuwa-black shadow-[0_0_24px_rgba(201,164,92,0.28)] transition-all hover:scale-[1.02] hover:bg-[#DFBE78]"
              >
                <span>Explore AYUWA Kitchen</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-ayuwa-ivory backdrop-blur-sm transition-colors hover:border-ayuwa-gold hover:text-ayuwa-gold"
              >
                Our Craft &amp; Origin
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section className="relative z-10 border-b border-ayuwa-gold/15 bg-ayuwa-charcoal py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-ayuwa-gold">
                House of AYUWA
              </p>
              <h2 className="font-serif text-3xl font-semibold text-ayuwa-ivory sm:text-5xl">
                Four Divisions, One Aesthetic
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ayuwa-stone">
              Launching deliberately in phases—beginning with AYUWA Kitchen in North Bengaluru,
              expanding into saffron, handloom Pashmina, and contemporary attire.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {businessDivisions.map((division) => (
              <article
                key={division.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-ayuwa-black p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ayuwa-gold/60 hover:shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ayuwa-gold/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div>
                  <span className="inline-flex rounded-full border border-ayuwa-gold/35 bg-ayuwa-gold/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ayuwa-gold">
                    {division.status}
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-ayuwa-ivory">
                    {division.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-ayuwa-gold/80">{division.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ayuwa-stone">{division.desc}</p>
                </div>
                <Link
                  to={division.route}
                  className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-ayuwa-gold transition-colors hover:text-[#DFBE78]"
                >
                  <span>{division.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Kashmir Craft & Saffron Origin (No Family Story) */}
      <section className="relative z-10 overflow-hidden border-b border-ayuwa-gold/15 bg-ayuwa-black py-24">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ayuwa-gold/5 blur-[110px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-ayuwa-gold">
              <Flame className="h-4 w-4" aria-hidden="true" />
              <span>The Craft of Kashmir</span>
            </div>
            <h2 className="font-serif text-3xl font-semibold text-ayuwa-ivory sm:text-5xl sm:leading-[1.12]">
              Crimson Saffron. <br />
              Chinar Seasons. <br />
              <span className="text-ayuwa-gold">Modern Precision.</span>
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-ayuwa-stone sm:text-base">
              Inspired by Pampore’s saffron fields and autumn Chinar canopies, AYUWA pairs timeless
              Kashmiri ingredients with clean, disciplined execution—from slow-brewed Kahwa and
              aromatic bowls in Bengaluru to hand-selected heirloom harvests.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="font-serif text-2xl font-semibold text-ayuwa-gold">A++</p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-ayuwa-stone">Mongra Grade</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-ayuwa-gold">4</p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-ayuwa-stone">Brand Divisions</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-ayuwa-gold">BLR</p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-ayuwa-stone">Phase 1 Kitchen</p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center rounded-3xl border border-ayuwa-gold/25 bg-gradient-to-b from-white/[0.03] to-transparent p-6">
            <ParallaxHero3D
              src="/images/kashmir-craft-collage.jpg"
              alt="AYUWA Kashmiri heritage, saffron, chinar leaves, samovar, shikara and carpet"
              className="aspect-[4/4] w-full max-w-md"
            />
          </div>
        </div>
      </section>

      {/* Stay Connected */}
      <section className="relative z-10 bg-ayuwa-charcoal py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-ayuwa-gold">
            Stay Connected
          </p>
          <h2 className="font-serif text-3xl font-semibold text-ayuwa-ivory sm:text-5xl">
            Follow the AYUWA Journey
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ayuwa-stone sm:text-base">
            Launch dispatches, seasonal Kashmiri drops, and updates straight from Bengaluru.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://www.instagram.com/ayuwa.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ayuwa-gold px-7 py-3.5 text-sm font-semibold text-ayuwa-black transition-all hover:scale-[1.02] hover:bg-[#DFBE78]"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Follow @ayuwa.in</span>
            </a>
            <a
              href="mailto:ayuwaofficial@gmail.com?subject=AYUWA%20Launch%20Updates"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-ayuwa-ivory transition-colors hover:border-ayuwa-gold hover:text-ayuwa-gold"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>ayuwaofficial@gmail.com</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
