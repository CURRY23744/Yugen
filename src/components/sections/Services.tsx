import { useReveal } from '@/hooks/useScroll';
import { services } from '@/data/restaurant';
import {
  Utensils,
  ShoppingBag,
  Bike,
  Users,
  PartyPopper,
  ChefHat,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Utensils,
  ShoppingBag,
  Bike,
  Users,
  PartyPopper,
  ChefHat,
};

export default function Services() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="services" className="relative py-32 md:py-48 overflow-hidden" style={{ background: 'var(--color-ink)' }}>
      {/* Decorative kanji */}
      <div
        className="absolute -left-10 top-20 text-[18rem] text-cream/[0.02] select-none pointer-events-none"
        style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 900 }}
      >
        接待
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={ref} className={`reveal reveal-up text-center mb-16 ${isVisible ? 'is-visible' : ''}`}>
          <p className="text-gold text-sm tracking-[0.4em] uppercase mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Nos Services
          </p>
          <h2 className="text-cream text-5xl md:text-6xl mb-2" style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 300 }}>
            おもてなし
          </h2>
          <h3 className="text-cream/90 text-3xl md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}>
            L'Art de Recevoir
          </h3>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Utensils;
            return (
              <div
                key={service.id}
                className="group relative p-8 border border-gold/10 hover:border-gold/30 transition-all duration-500 hover-lift bg-ink-light/30"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                  transition: `all 0.7s ease ${i * 0.1}s`,
                }}
              >
                {/* Icon */}
                <div className="mb-6 relative w-14 h-14 flex items-center justify-center border border-gold/20 group-hover:border-gold/50 transition-colors duration-500">
                  <Icon size={24} className="text-gold transition-transform duration-500 group-hover:scale-110" />
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/5 transition-colors duration-500" style={{ animation: 'pulseGlow 3s ease-in-out infinite' }} />
                </div>

                <h4 className="text-cream text-xl mb-3 group-hover:text-gold transition-colors duration-300" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}>
                  {service.title}
                </h4>
                <p className="text-cream/50 text-sm leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {service.description}
                </p>

                {/* Bottom accent line */}
                <span className="absolute bottom-0 left-0 h-px bg-gold w-0 group-hover:w-full transition-all duration-700" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
