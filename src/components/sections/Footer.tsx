import { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, ArrowUp } from 'lucide-react';
import { restaurant, navLinks } from '@/data/restaurant';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const handleNav = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative pt-24 pb-8 overflow-hidden" style={{ background: 'var(--color-ink)' }}>
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl text-cream" style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 300 }}>
                {restaurant.nameJp}
              </span>
              <span className="w-px h-8 bg-gold/30" />
              <span className="text-sm tracking-[0.3em] text-gold uppercase" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {restaurant.name}
              </span>
            </div>
            <p className="text-cream/50 text-sm leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {restaurant.description}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-gold text-xs tracking-[0.2em] uppercase mb-5" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Navigation
            </p>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-cream/50 hover:text-gold transition-colors duration-300 text-sm tracking-wide group flex items-center gap-2"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    <span className="w-0 h-px bg-gold group-hover:w-4 transition-all duration-300" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-gold text-xs tracking-[0.2em] uppercase mb-5" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Contact
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-cream/50 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                <MapPin size={16} className="text-gold/60 mt-0.5 flex-shrink-0" />
                {restaurant.address}
              </li>
              <li>
                <a href={`tel:${restaurant.phone}`} className="flex items-center gap-3 text-cream/50 hover:text-gold transition-colors text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  <Phone size={16} className="text-gold/60 flex-shrink-0" />
                  {restaurant.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${restaurant.email}`} className="flex items-center gap-3 text-cream/50 hover:text-gold transition-colors text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  <Mail size={16} className="text-gold/60 flex-shrink-0" />
                  {restaurant.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <p className="text-gold text-xs tracking-[0.2em] uppercase mb-5" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Horaires
            </p>
            <ul className="space-y-3">
              {restaurant.hours.map((h) => (
                <li key={h.day} className="text-cream/50 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  <p className="text-cream/70">{h.day}</p>
                  <p>{h.time}</p>
                </li>
              ))}
            </ul>
            <button
              onClick={() => handleNav('#reservation')}
              className="mt-5 px-5 py-2 border border-gold/30 text-gold hover:bg-gold hover:text-ink transition-all duration-500 text-xs tracking-[0.2em] uppercase"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Réserver
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="jp-divider text-gold/30 text-sm mb-8">幽玄</div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-cream/30 text-xs" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          <p>© {new Date().getFullYear()} {restaurant.name}. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-gold transition-colors">Politique de confidentialité</a>
          </div>
        </div>
      </div>

      {/* Back to top */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 w-12 h-12 glass flex items-center justify-center transition-all duration-500 ${
          showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="Back to top"
      >
        <ArrowUp size={20} className="text-gold" />
      </button>
    </footer>
  );
}
