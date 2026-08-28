import { useReveal, useParallax } from '@/hooks/useScroll';

export default function Chef() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const { ref: imgRef, offset } = useParallax<HTMLImageElement>(0.12);

  return (
    <section className="relative py-32 md:py-48 overflow-hidden" style={{ background: 'var(--color-ink-soft)' }}>
      {/* Decorative kanji */}
      <div
        className="absolute right-10 top-10 text-[16rem] text-cream/[0.02] select-none pointer-events-none"
        style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 900 }}
      >
        料理人
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Chef image */}
          <div className={`reveal reveal-left ${isVisible ? 'is-visible' : ''}`}>
            <div className="relative">
              <div className="relative overflow-hidden">
                <img
                  ref={imgRef}
                  src="https://images.pexels.com/photos/23436810/pexels-photo-23436810.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                  alt="Chef portrait"
                  className="w-full h-[640px] object-cover"
                  style={{ transform: `translateY(${offset}px)` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              </div>
              {/* Signature accent */}
              <div className="absolute -bottom-4 right-8 glass px-8 py-5">
                <p className="text-cream text-2xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}>
                  Hiroshi Tanaka
                </p>
                <p className="text-gold text-xs tracking-[0.2em] uppercase mt-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Chef Exécutif
                </p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className={`reveal reveal-right ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <p className="text-gold text-sm tracking-[0.4em] uppercase mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Le Chef
            </p>
            <h2 className="text-cream text-5xl md:text-6xl mb-2" style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 300 }}>
              料理長
            </h2>
            <h3 className="text-cream/90 text-3xl md:text-4xl mb-8" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}>
              Maître de la Cuisine
            </h3>

            <div className="space-y-5 text-cream/70 text-lg leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              <p>
                Formé pendant douze ans auprès des plus grands maîtres de Kyoto, le chef
                Hiroshi Tanaka a fait du respect du produit son credo. Chaque poisson est
                examiné, touché, senti avant d'être sublimé par son couteau.
              </p>
              <p>
                Sa philosophie est simple : <span className="text-gold">« Le cuisinier disparaît derrière le plat. »</span>
                L'ingrédient est roi, le geste est invisible, l'émotion est totale.
              </p>
            </div>

            {/* Specialties tags */}
            <div className="mt-10">
              <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Spécialités
              </p>
              <div className="flex flex-wrap gap-3">
                {['Edomae Sushi', 'Kaiseki', 'Sukiyaki Wagyu', 'Omakase'].map((s, i) => (
                  <span
                    key={s}
                    className="px-4 py-2 border border-gold/20 text-cream/70 text-sm tracking-wide hover:border-gold/50 hover:text-gold transition-colors duration-300"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'translateY(0)' : 'translateY(15px)',
                      transition: `all 0.6s ease ${0.4 + i * 0.1}s`,
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
