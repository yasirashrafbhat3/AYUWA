import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Kitchen', to: '/kitchen' },
  { label: 'Menu', to: '/kitchen/menu' },
  { label: 'Foods', to: '/foods' },
  { label: 'Pashmina', to: '/pashmina' },
  { label: 'Attire', to: '/attire' },
  { label: 'Our Story', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-ayuwa-gold/20 bg-ayuwa-black/95 text-ayuwa-ivory backdrop-blur-md">
      <div className="editorial-container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src="/images/ayuwa-logo.svg" alt="AYUWA" className="h-10 w-auto" />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-ayuwa-gold' : 'text-ayuwa-ivory/80 hover:text-ayuwa-gold-soft'}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/kitchen" className="hidden rounded-full bg-ayuwa-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-ayuwa-black hover:bg-ayuwa-gold-soft lg:inline-block">
          Explore Kitchen
        </Link>
        <button onClick={() => setOpen(!open)} className="rounded-full border border-ayuwa-gold/30 p-2 lg:hidden" aria-label="Menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-ayuwa-gold/15 bg-ayuwa-black px-4 pb-6 pt-3 lg:hidden">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-base text-ayuwa-ivory/90 hover:bg-ayuwa-charcoal">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
