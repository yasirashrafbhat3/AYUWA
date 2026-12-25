import { ArrowUpRight, Flame, Sparkles, UtensilsCrossed } from 'lucide-react';
import { useState } from 'react';
import { HeritageDivider } from '../components/heritage/HeritageDivider';
import { KaleenBorder } from '../components/heritage/KaleenBorder';

type Category = 'All' | 'Wazwan Bowls' | 'Saffron Kahwa' | 'Sides';

const MENU: {
  name: string;
  category: Exclude<Category, 'All'>;
  price: string;
  tag: string;
  desc: string;
}[] = [
  {
    name: 'Signature Rogan Josh Bowl',
    category: 'Wazwan Bowls',
    price: '₹349',
    tag: 'Medium Spice',
    desc: 'Slow-simmered Kashmiri chili & fennel gravy served over fragrant saffron-kissed basmati rice.'
  },
  {
    name: 'Saffron Yakhni Bowl',
    category: 'Wazwan Bowls',
    price: '₹329',
    tag: 'Mild · Aromatic',
    desc: 'Silky yogurt broth infused with whole green cardamom, dry mint, and heirloom valley spices.'
  },
  {
    name: 'Rista Heritage Bowl',
    category: 'Wazwan Bowls',
    price: '₹379',
    tag: 'Classic Wazwan',
    desc: 'Hand-pounded tender meatballs simmered in deep crimson Koshur mirch gravy with steamed rice.'
  },
  {
    name: 'Pampore Mongra Kahwa',
    category: 'Saffron Kahwa',
    price: '₹149',
    tag: 'Hot · Ceremonial',
    desc: 'Green tea steeped with cinnamon bark, crushed cardamom, A++ saffron strands, and slivered almonds.'
  },
  {
    name: 'Iced Saffron Kahwa',
    category: 'Saffron Kahwa',
    price: '₹169',
    tag: 'Chilled',
    desc: 'Crisp Bengaluru-ready cold infusion of saffron, honeyed floral notes, and toasted Mamra almonds.'
  },
  {
    name: 'Kashmiri Walnut Chutney',
    category: 'Sides',
    price: '₹79',
    tag: 'Hand-Ground',
    desc: 'Freshly ground valley walnuts, mint, and green chili to balance rich Wazwan gravies.'
  }
];

const CATEGORIES: Category[] = ['All', 'Wazwan Bowls', 'Saffron Kahwa', 'Sides'];

export default function Kitchen() {
  const [active, setActive] = useState<Category>('All');
  const filtered = active === 'All' ? MENU : MENU.filter((item) => item.category === active);

  return (
    <div className="bg-[#12100E] text-[#F7F1E5]">
      <KaleenBorder />

      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C5A059]/35 bg-[#C5A059]/10 px-4 py-1.5">
            <UtensilsCrossed className="h-3.5 w-3.5 text-[#E6A23C]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C5A059]">
              Phase 1 · Bengaluru Launch
            </span>
          </div>
          <h1 className="font-serif text-4xl font-semibold sm:text-6xl">
            AYUWA <span className="text-[#C5A059]">Kitchen</span>
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-[#F7F1E5]/75 sm:text-base">
            Authentic Kashmiri flavors crafted for everyday modern Bengaluru—slow-simmered Wazwan
            bowls, ceremonial saffron Kahwa, and hand-ground accompaniments.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-12 flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-all ${
                active === cat
                  ? 'border-[#C5A059] bg-[#C5A059] text-[#12100E]'
                  : 'border-[#C5A059]/25 text-[#F7F1E5]/75 hover:border-[#C5A059]/60 hover:text-[#C5A059]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.name}
              className="group flex flex-col justify-between rounded-2xl border border-[#C5A059]/20 bg-[#171411] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A059]/65"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#C5A059]/30 bg-[#C5A059]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#C5A059]">
                    <Flame className="h-3 w-3" aria-hidden="true" />
                    {item.tag}
                  </span>
                  <span className="font-serif text-xl font-semibold text-[#E6A23C]">
                    {item.price}
                  </span>
                </div>
                <h2 className="mt-5 font-serif text-2xl font-semibold text-[#F7F1E5]">
                  {item.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F7F1E5]/70">{item.desc}</p>
              </div>

              <a
                href={`mailto:ayuwaofficial@gmail.com?subject=Pre-Order:%20${encodeURIComponent(item.name)}`}
                className="mt-7 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#C5A059] transition-all hover:bg-[#C5A059] hover:text-[#12100E]"
              >
                <span>Pre-Order / Inquire</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-14 flex items-center justify-center gap-2 text-xs text-[#F7F1E5]/55">
          <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
          <span>Full live ordering launches with AYUWA Kitchen in North Bengaluru.</span>
        </div>
      </section>

      <HeritageDivider />
      <KaleenBorder />
    </div>
  );
}
