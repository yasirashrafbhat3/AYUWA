import { useState } from 'react';
import { MENU_CATEGORIES, menuItems, MenuCategory } from '../data/menu';

export default function Menu() {
  const [cat, setCat] = useState<'All' | MenuCategory>('All');
  const [search, setSearch] = useState('');
  const filtered = menuItems.filter((i) => (cat === 'All' || i.category === cat) && i.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <section className="py-14">
      <div className="editorial-container">
        <h1 className="font-serif text-4xl font-semibold sm:text-5xl">AYUWA Kitchen Menu</h1>
        <p className="mt-2 text-sm text-ayuwa-muted">Sample pre-launch menu prices in INR · RT Nagar & Hebbal, Bengaluru.</p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(['All', ...MENU_CATEGORIES] as const).map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider ${cat === c ? 'bg-kitchen-forest text-white' : 'bg-white text-ayuwa-black border border-ayuwa-black/10'}`}>
                {c}
              </button>
            ))}
          </div>
          <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search dishes..." className="rounded-full border border-ayuwa-black/15 bg-white px-4 py-2 text-sm outline-none focus:border-ayuwa-gold" />
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <div key={item.id} className="rounded-2xl border border-ayuwa-black/10 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-kitchen-forest">
                <span>{item.category} · {item.isVeg ? 'Veg' : 'Non-Veg/Egg'}</span>
                <span className="text-base font-bold text-ayuwa-black">₹{item.price}</span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-semibold">{item.name}</h2>
              <p className="mt-2 text-sm text-ayuwa-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
