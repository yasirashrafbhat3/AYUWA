import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';

export function Footer() {
  return (
    <footer className="border-t border-ayuwa-gold/20 bg-ayuwa-black text-ayuwa-ivory">
      <div className="editorial-container grid gap-8 py-12 md:grid-cols-3">
        <div>
          <img src="/images/ayuwa-logo.svg" alt="AYUWA" className="h-10 w-auto" />
          <p className="mt-3 text-sm text-ayuwa-ivory/70">{siteConfig.brand.tagline}</p>
        </div>
        <div className="space-y-2 text-sm text-ayuwa-ivory/75">
          <p className="font-serif text-lg text-ayuwa-gold">Explore</p>
          <div className="flex flex-col gap-1.5">
            <Link to="/kitchen" className="hover:text-ayuwa-gold">AYUWA Kitchen</Link>
            <Link to="/kitchen/menu" className="hover:text-ayuwa-gold">Menu</Link>
            <Link to="/foods" className="hover:text-ayuwa-gold">AYUWA Foods</Link>
            <Link to="/about" className="hover:text-ayuwa-gold">Our Story</Link>
          </div>
        </div>
        <div className="space-y-2 text-sm text-ayuwa-ivory/75">
          <p className="font-serif text-lg text-ayuwa-gold">Connect</p>
          <p>{siteConfig.brand.email}</p>
          <p>Instagram: {siteConfig.brand.instagramHandle}</p>
          <p>{siteConfig.brand.currentBase}</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-ayuwa-ivory/50">
        © {siteConfig.brand.establishedYear}–{new Date().getFullYear()} AYUWA. Origin: Kashmir, India.
      </div>
    </footer>
  );
}
