import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { restaurant } from '@/data/restaurant';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollToMenu = () =>
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToReservation = () =>
    document.querySelector('#reservation')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Video background */}
      <div
        className="absolute inset-0"
        style={{
          transform: `scale(1.1) translateY(${scrollY * 0.4}px)`,
          transition: 'transform 0.1s linear',
        }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.pexels.com/photos/8951147/pexels-photo-8951147.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          className="w-full h-full object-cover"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-chef-making-sushi-2633/1080p.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/50 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-ink/60" />
      </div>

      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            width: `${2 + Math.random() * 4}px`,
            height: `${2 + Math.random() * 4}px`,
            background: `rgba(201, 169, 97, ${0.2 + Math.random() * 0.3})`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${4 + Math.random() * 4}s`,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <p
          className="text-gold text-sm md:text-base tracking-[0.5em] uppercase mb-6"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 1.2s ease 0.3s',
          }}
        >
          {restaurant.taglineJp} — {restaurant.tagline}
        </p>

        <h1
          className="text-cream text-7xl md:text-9xl lg:text-[10rem] leading-none mb-4"
          style={{
            fontFamily: "'Noto Serif JP', serif",
            fontWeight: 200,
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 1.5s cubic-bezier(0.22, 1, 0.36, 1) 0.5s',
          }}
        >
          {restaurant.nameJp}
        </h1>

        <div
          className="flex items-center gap-4 mb-8"
          style={{
            opacity: loaded ? 1 : 0,
            transition: 'all 1s ease 0.8s',
          }}
        >
          <span className="w-12 h-px bg-gold/50" />
          <span
            className="text-gradient-gold text-2xl md:text-4xl tracking-[0.2em]"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}
          >
            {restaurant.name}
          </span>
          <span className="w-12 h-px bg-gold/50" />
        </div>

        <p
          className="text-cream/70 max-w-xl text-base md:text-lg leading-relaxed mb-12"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 1.2s ease 1s',
          }}
        >
          {restaurant.description}
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 1.2s ease 1.2s',
          }}
        >
          <button
            onClick={scrollToMenu}
            className="magnetic-btn group relative px-10 py-4 overflow-hidden border border-gold/40 text-cream tracking-[0.2em] text-sm uppercase"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1rem' }}
          >
            <span className="relative z-10 transition-colors duration-500 group-hover:text-ink">
              Découvrir le menu
            </span>
            <span className="absolute inset-0 bg-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
          </button>

          <button
            onClick={scrollToReservation}
            className="magnetic-btn group relative px-10 py-4 overflow-hidden text-ink tracking-[0.2em] text-sm uppercase"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1rem', background: 'var(--color-gold)' }}
          >
            <span className="relative z-10 transition-colors duration-500 group-hover:text-cream">
              Réserver une table
            </span>
            <span className="absolute inset-0 bg-shu scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 1s ease 1.5s',
        }}
      >
        <span className="text-cream/40 text-xs tracking-[0.3em] uppercase" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          Défiler
        </span>
        <ArrowDown size={16} className="text-gold/60 animate-bounce" />
      </div>

      {/* Vertical Japanese text decoration */}
      <div
        className="hidden md:block absolute right-8 top-1/2 -translate-y-1/2 vertical-text text-cream/15 text-lg tracking-[0.3em]"
        style={{ fontFamily: "'Noto Serif JP', serif" }}
      >
        日本料理 · 最高品質
      </div>
    </section>
  );
}
