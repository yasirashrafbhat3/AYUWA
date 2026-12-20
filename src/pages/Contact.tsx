import { siteConfig } from '../config/siteConfig';
export default function Contact() {
  return (
    <section className="py-20">
      <div className="editorial-container max-w-3xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ayuwa-gold-deep">Get in Touch</p>
        <h1 className="font-serif text-5xl font-semibold">Contact AYUWA</h1>
        <p className="text-base text-ayuwa-muted">Email: <a href={`mailto:${siteConfig.brand.email}`} className="font-semibold text-kitchen-forest underline">{siteConfig.brand.email}</a></p>
        <p className="text-base text-ayuwa-muted">Instagram: {siteConfig.brand.instagramHandle}</p>
        <p className="text-base text-ayuwa-muted">Location: {siteConfig.brand.currentBase}</p>
      </div>
    </section>
  );
}
