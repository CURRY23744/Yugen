import { useReveal, useParallax } from '@/hooks/useScroll';
import { specialties } from '@/data/restaurant';

export default function Specialties() {
  const { ref: headerRef, isVisible: headerVisible } = useReveal<HTMLDivElement>();

  return (
    <section className="relative py-32 md:py-48 overflow-hidden" style={{ background: 'var(--color-ink)' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className={`reveal reveal-up text-center mb-20 ${headerVisible ? 'is-visible' : ''}`}>
          <p className="text-gold text-sm tracking-[0.4em] uppercase mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Nos Spécialités
          </p>
          <h2 className="text-cream text-5xl md:text-6xl mb-2" style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 300 }}>
            看板料理
          </h2>
          <h3 className="text-cream/90 text-3xl md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}>
            Plats d'Exception
          </h3>
        </div>

        {/* Specialty cards */}
        <div className="space-y-32">
          {specialties.map((sp, i) => (
            <SpecialtyCard key={sp.id} specialty={sp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SpecialtyCard({ specialty, index }: { specialty: typeof specialties[0]; index: number }) {
  const { ref: revealRef, isVisible } = useReveal<HTMLDivElement>();
  const { ref: parallaxRef, offset } = useParallax<HTMLImageElement>(0.1);
  const isEven = index % 2 === 0;

  return (
    <div ref={revealRef} className="relative">
      <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
        {/* Image */}
        <div
          className={`relative ${isEven ? 'lg:order-1' : 'lg:order-2'} ${
            isVisible ? 'is-visible' : ''
          } reveal ${isEven ? 'reveal-left' : 'reveal-right'}`}
        >
          <div className="relative overflow-hidden group">
            <img
              ref={parallaxRef}
              src={specialty.image}
              alt={specialty.name}
              className="w-full h-[500px] object-cover transition-transform duration-1000 group-hover:scale-105"
              style={{ transform: `translateY(${offset}px)` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            {/* Number badge */}
            <div className="absolute top-6 left-6 glass px-4 py-2">
              <span className="text-gradient-gold text-2xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}>
                0{index + 1}
              </span>
            </div>
          </div>
        </div>

        {/* Text */}
        <div className={`${isEven ? 'lg:order-2' : 'lg:order-1'} ${isVisible ? 'is-visible' : ''} reveal ${isEven ? 'reveal-right' : 'reveal-left'}`} style={{ transitionDelay: '0.15s' }}>
          <p className="text-gold/60 text-sm tracking-[0.2em] mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
            {specialty.nameJp}
          </p>
          <h3 className="text-cream text-4xl md:text-5xl mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}>
            {specialty.name}
          </h3>
          <div className="w-16 h-px bg-gold/40 mb-6" />
          <p className="text-cream/70 text-lg leading-relaxed mb-8" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            {specialty.description}
          </p>
          <div className="flex items-center gap-4">
            <span className="text-cream/40 text-sm tracking-[0.2em] uppercase" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Prix
            </span>
            <span className="text-gradient-gold text-3xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}>
              {specialty.price}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
