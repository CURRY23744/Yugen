import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, restaurant } from '@/data/restaurant';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);

      const sections = navLinks.map((l) => l.href.replace('#', ''));
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-700 ${
          scrolled ? 'glass py-3' : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => handleNav('#home')} className="flex items-center gap-3 group">
            <span
              className="text-2xl text-cream transition-colors group-hover:text-gold"
              style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 400 }}
            >
              {restaurant.nameJp}
            </span>
            <span className="hidden sm:block w-px h-6 bg-gold/30" />
            <span
              className="hidden sm:block text-sm tracking-[0.3em] text-gold uppercase"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {restaurant.name}
            </span>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const id = link.href.replace('#', '');
              const active = activeSection === id;
              return (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className={`relative px-4 py-2 text-sm tracking-wide transition-colors duration-300 ${
                    active ? 'text-gold' : 'text-cream/70 hover:text-cream'
                  }`}
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.05rem' }}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-gold transition-all duration-500 ${
                      active ? 'w-6' : 'w-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden text-cream p-2"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen menu */}
      <div
        className={`fixed inset-0 z-[1001] lg:hidden transition-all duration-500 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ background: 'var(--color-ink)' }}
      >
        <div className="flex justify-end p-6">
          <button onClick={() => setMobileOpen(false)} className="text-cream p-2" aria-label="Close menu">
            <X size={28} />
          </button>
        </div>
        <div className="flex flex-col items-center justify-center h-full gap-2 -mt-20">
          {navLinks.map((link, i) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="text-3xl text-cream/80 hover:text-gold transition-all duration-500 py-3"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 400,
                transform: mobileOpen ? 'translateY(0)' : 'translateY(30px)',
                opacity: mobileOpen ? 1 : 0,
                transition: `all 0.6s ease ${i * 0.07}s`,
              }}
            >
              {link.label}
            </button>
          ))}
          <div className="jp-divider w-48 mt-8 text-xs text-gold/50">幽玄</div>
        </div>
      </div>
    </>
  );
}
