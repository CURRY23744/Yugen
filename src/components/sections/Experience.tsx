import { useReveal, useParallax } from '@/hooks/useScroll';

const experiences = [
  {
    jp: '雰囲気',
    title: 'L\'Ambiance',
    text: "Une lumière tamisée, des bois sombres, le murmure de l'eau et le geste précis du chef au comptoir. Yūgen crée une bulle hors du temps, où chaque détail invite au recueillement.",
    image: 'https://images.pexels.com/photos/29266927/pexels-photo-29266927.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    jp: '装飾',
    title: 'La Décoration',
    text: "Des matériaux bruts — bois laqué, pierre naturelle, papier washi — dialoguent avec des lignes contemporaines. L'espace respire le Japon d'aujourd'hui : respectueux et audacieux.",
    image: 'https://images.pexels.com/photos/18859064/pexels-photo-18859064.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    jp: '技芸',
    title: 'La Cuisine',
    text: 'Au comptoir, le chef devient performer. Chaque coupe, chaque dressage est un moment de théâtre culinaire. Vous ne mangez pas un plat, vous assistez à sa naissance.',
    image: 'https://images.pexels.com/photos/8951147/pexels-photo-8951147.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export default function Experience() {
  const { ref: headerRef, isVisible: headerVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="experience" className="relative py-32 md:py-48 overflow-hidden" style={{ background: 'var(--color-ink-soft)' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className={`reveal reveal-up text-center mb-20 ${headerVisible ? 'is-visible' : ''}`}>
          <p className="text-gold text-sm tracking-[0.4em] uppercase mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            L'Expérience
          </p>
          <h2 className="text-cream text-5xl md:text-6xl mb-2" style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 300 }}>
            体験
          </h2>
          <h3 className="text-cream/90 text-3xl md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}>
            Ce qui vous attend
          </h3>
          <p className="text-cream/50 max-w-2xl mx-auto mt-6 text-lg leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Bien plus qu'un repas, Yūgen est une immersion totale dans l'art de vivre japonais.
            Chaque sens est sollicité, chaque instant est pensé.
          </p>
        </div>

        {/* Experience blocks */}
        <div className="space-y-24">
          {experiences.map((exp, i) => (
            <ExperienceBlock key={exp.title} exp={exp} index={i} />
          ))}
        </div>

        {/* Bottom quote */}
        <div className="text-center mt-24 max-w-3xl mx-auto">
          <div className="jp-divider max-w-xs mx-auto mb-8 text-gold/40">✦</div>
          <p className="text-cream/60 text-2xl md:text-3xl italic leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}>
            « Manger chez Yūgen, c'est faire un voyage au Japon sans quitter Paris. »
          </p>
          <p className="text-gold/60 text-sm tracking-[0.2em] uppercase mt-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            — Le Figaro Gourmet
          </p>
        </div>
      </div>
    </section>
  );
}

function ExperienceBlock({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const { ref: imgRef, offset } = useParallax<HTMLImageElement>(0.12);
  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <div className={`relative ${isEven ? 'lg:order-1' : 'lg:order-2'} ${isVisible ? 'is-visible' : ''} reveal ${isEven ? 'reveal-left' : 'reveal-right'}`}>
        <div className="relative overflow-hidden group">
          <img
            ref={imgRef}
            src={exp.image}
            alt={exp.title}
            className="w-full h-[400px] md:h-[480px] object-cover transition-transform duration-1000 group-hover:scale-105"
            style={{ transform: `translateY(${offset}px)` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          <span className="absolute top-6 left-6 text-cream/80 text-5xl" style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 300 }}>
            {exp.jp}
          </span>
        </div>
      </div>
      <div className={`${isEven ? 'lg:order-2' : 'lg:order-1'} ${isVisible ? 'is-visible' : ''} reveal ${isEven ? 'reveal-right' : 'reveal-left'}`} style={{ transitionDelay: '0.15s' }}>
        <h3 className="text-cream text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}>
          {exp.title}
        </h3>
        <div className="w-12 h-px bg-gold/40 mb-6" />
        <p className="text-cream/70 text-lg leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          {exp.text}
        </p>
      </div>
    </div>
  );
}
