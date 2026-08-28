import { useReveal, useParallax } from '@/hooks/useScroll';
import { restaurant } from '@/data/restaurant';

export default function About() {
  const { ref: revealRef, isVisible } = useReveal<HTMLDivElement>();
  const { ref: parallaxRef, offset } = useParallax<HTMLImageElement>(0.15);

  return (
    <section
      id="about"
      className="relative py-32 md:py-48 bg-paper-texture overflow-hidden"
      style={{ background: 'var(--color-ink)' }}
    >
      {/* Decorative background kanji */}
      <div
        className="absolute -right-20 top-20 text-[20rem] text-cream/[0.02] select-none pointer-events-none"
        style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 900 }}
      >
        禪
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <div ref={revealRef} className={`reveal reveal-left ${isVisible ? 'is-visible' : ''}`}>
            <div className="relative">
              <div className="relative overflow-hidden">
                <img
                  ref={parallaxRef}
                  src="https://images.pexels.com/photos/19369058/pexels-photo-19369058.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                  alt="Chef at Tokyo kitchen counter"
                  className="w-full h-[600px] object-cover"
                  style={{ transform: `translateY(${offset}px)` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              </div>
              {/* Gold frame accent */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r-2 border-b-2 border-gold/40" />
              <div className="absolute -top-6 -left-6 w-32 h-32 border-l-2 border-t-2 border-gold/40" />

              {/* Floating stat card */}
              <div className="absolute bottom-8 left-8 glass px-6 py-4">
                <p className="text-gradient-gold text-4xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}>
                  15
                </p>
                <p className="text-cream/60 text-xs tracking-[0.2em] uppercase mt-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Ans d'excellence
                </p>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className={`reveal reveal-right ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <p className="text-gold text-sm tracking-[0.4em] uppercase mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              À Propos
            </p>
            <h2 className="text-cream text-5xl md:text-6xl mb-2" style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 300 }}>
              私たちの物語
            </h2>
            <h3 className="text-cream/90 text-3xl md:text-4xl mb-8" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}>
              Notre Histoire
            </h3>

            <div className="space-y-6 text-cream/70 text-lg leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}>
              <p>
                {restaurant.name} est né d'un rêve : porter à Paris l'essence la plus pure de la
                gastronomie japonaise. Chaque plat est une fenêtre ouverte sur le Japon, son
                respect des saisons, sa quête d'harmonie entre l'homme et la nature.
              </p>
              <p>
                Notre chef, formé auprès des maîtres de Kyoto et Tokyo, orchestre une cuisine où
                la précision du geste rencontre la poésie de la présentation. Les produits,
                choisis avec une exigence absolue, arrivent chaque matin des meilleurs marchés
                de la mer et de la terre.
              </p>
              <p>
                Au-delà de l'assiette, {restaurant.name} est une philosophie : celle du <em className="text-gold not-italic">yūgen</em> —
                cette beauté profonde et mystérieuse que l'on pressent sans pouvoir pleinement
                la décrire.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-3 gap-6 mt-12">
              {[
                { jp: '技', label: 'Savoir-faire' },
                { jp: '鮮', label: 'Fraischeur' },
                { jp: '和', label: 'Harmonie' },
              ].map((v, i) => (
                <div
                  key={v.label}
                  className="text-center border-t border-gold/20 pt-4"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                    transition: `all 0.8s ease ${0.4 + i * 0.15}s`,
                  }}
                >
                  <p className="text-gold text-3xl mb-1" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                    {v.jp}
                  </p>
                  <p className="text-cream/50 text-xs tracking-[0.2em] uppercase" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {v.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
