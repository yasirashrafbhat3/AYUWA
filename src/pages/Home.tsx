import { ArrowRight, Instagram, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ParallaxHero3D } from '../components/common/ParallaxHero3D';
import { businessDivisions } from '../data/divisions';

export default function Home() {
  return (
    <div className="bg-ayuwa-black text-ayuwa-ivory">
      {/* Hero with Live 3D Founder & Saffron Portrait */}
      <section className="relative overflow-hidden border-b border-white/10 bg-ayuwa-black">
        <div className="pointer-events-auto absolute inset-y-0 right-0 flex w-full items-end justify-end lg:w-[58%]">
          <ParallaxHero3D
            src="/images/founder-saffron-cutout.png"
            alt="AYUWA founder holding AYUWA Premium Kashmiri Saffron"
            className="h-[92%] w-full opacity-95"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ayuwa-black via-ayuwa-black/80 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ayuwa-black via-transparent to-ayuwa-black/35"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ayuwa-gold">
              Kashmir Origin · Bengaluru Launch
            </p>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-ayuwa-ivory sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
              Rooted in Kashmir. <br className="hidden sm:inline" />
              <span className="text-ayuwa-gold">Made for the World.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ayuwa-ivory/80 sm:text-lg">
              AYUWA brings together the authenticity of Kashmir, the warmth of family, and a modern
              vision for food, craftsmanship, and everyday living.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/kitchen"
                className="inline-flex items-center gap-2 rounded-full bg-ayuwa-gold px-7 py-3.5 text-sm font-semibold text-ayuwa-black transition-colors hover:bg-ayuwa-gold/90"
              >
                <span>Explore AYUWA Kitchen</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-ayuwa-ivory transition-colors hover:border-ayuwa-gold hover:text-ayuwa-gold"
              >
                Discover Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section className="border-b border-white/10 bg-ayuwa-charcoal py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ayuwa-gold">
              House of AYUWA
            </p>
            <h2 className="font-serif text-3xl font-semibold text-ayuwa-ivory sm:text-4xl">
              Four Divisions, One Parent Vision
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ayuwa-stone sm:text-base">
              AYUWA is structured as an umbrella consumer brand launching responsibly in phases—beginning
              with AYUWA Kitchen in North Bengaluru.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {businessDivisions.map((division) => (
              <article
                key={division.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-ayuwa-black p-6 transition-colors hover:border-ayuwa-gold/50"
              >
                <div>
                  <span className="inline-flex rounded-full border border-ayuwa-gold/40 bg-ayuwa-gold/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-ayuwa-gold">
                    {division.status}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-ayuwa-ivory">
                    {division.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-ayuwa-gold/80">{division.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ayuwa-stone">{division.desc}</p>
                </div>
                <Link
                  to={division.route}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ayuwa-gold hover:text-ayuwa-gold/80"
                >
                  <span>{division.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Kashmir Heritage with 3D Saffron Portrait */}
      <section className="border-b border-white/10 bg-ayuwa-black py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ayuwa-gold">
              Our Kashmir Heritage
            </p>
            <h2 className="font-serif text-3xl font-semibold text-ayuwa-ivory sm:text-4xl">
              Five Family Names. One Enduring Standard.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ayuwa-stone sm:text-base">
              AYUWA draws its name from Amaan, Yasir, Umaira, Wazeera, and Ashraf. Beginning in
              Khonmoh, Srinagar with saffron, our journey bridges Kashmir’s cultural depth with
              Bengaluru’s entrepreneurial energy.
            </p>
            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-ayuwa-gold hover:text-ayuwa-gold/80"
              >
                <span>Read the complete founder &amp; family story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-ayuwa-gold/25">
            <ParallaxHero3D
              src="/images/founder-saffron-cutout.png"
              alt="AYUWA founder with Kashmiri saffron"
              className="aspect-[4/3] w-full"
            />
          </div>
        </div>
      </section>

      {/* Stay Connected */}
      <section className="bg-ayuwa-charcoal py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ayuwa-gold">
            Stay Connected
          </p>
          <h2 className="font-serif text-3xl font-semibold text-ayuwa-ivory sm:text-4xl">
            Follow the AYUWA Kitchen Launch
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://www.instagram.com/ayuwa.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ayuwa-gold px-6 py-3 text-sm font-semibold text-ayuwa-black hover:bg-ayuwa-gold/90"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Follow @ayuwa.in</span>
            </a>
            <a
              href="mailto:ayuwaofficial@gmail.com?subject=AYUWA%20Launch%20Updates"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-ayuwa-ivory hover:border-ayuwa-gold hover:text-ayuwa-gold"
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
