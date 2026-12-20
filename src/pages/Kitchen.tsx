import { Link } from 'react-router-dom';
import { Utensils } from 'lucide-react';
import { isKitchenOrderLive, siteConfig } from '../config/siteConfig';

export default function Kitchen() {
  const live = isKitchenOrderLive();
  return (
    <section className="bg-kitchen-forest py-20 text-ayuwa-ivory">
      <div className="editorial-container max-w-4xl">
        <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-200">
          Launching First
        </span>
        <h1 className="mt-5 font-serif text-5xl font-semibold">Authentic Roots. <span className="text-ayuwa-gold">Modern Meals.</span></h1>
        <p className="mt-5 text-lg text-ayuwa-ivory/85">
          Kashmiri flavours, protein bowls, quick meals, and Kashmiri kahwa prepared for everyday life in {siteConfig.kitchen.serviceAreas.join(' & ')}, Bengaluru.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/kitchen/menu" className="inline-flex items-center gap-2 rounded-full bg-ayuwa-gold px-7 py-3.5 text-sm font-semibold text-ayuwa-black">
            <Utensils className="h-4 w-4" /> Browse Menu
          </Link>
          {live ? (
            <a href={siteConfig.kitchen.ownlyUrl} target="_blank" rel="noreferrer" className="rounded-full border border-ayuwa-gold px-7 py-3.5 text-sm font-semibold text-ayuwa-gold">
              Order on Ownly
            </a>
          ) : (
            <span className="rounded-full border border-white/25 px-7 py-3.5 text-sm text-ayuwa-ivory/80">
              Launching on Ownly Soon
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
