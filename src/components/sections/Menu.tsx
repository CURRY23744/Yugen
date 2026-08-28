import { useState, useMemo } from 'react';
import { X } from 'lucide-react';
import { menuItems, categories, type MenuItem } from '@/data/restaurant';
import { useReveal } from '@/hooks/useScroll';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  const filtered = useMemo(() => {
    if (activeCategory === 'Tous') return menuItems;
    return menuItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="menu" className="relative py-32 md:py-48 overflow-hidden" style={{ background: 'var(--color-ink-soft)' }}>
      {/* Decorative kanji */}
      <div
        className="absolute -left-20 bottom-20 text-[20rem] text-cream/[0.02] select-none pointer-events-none"
        style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 900 }}
      >
        献立
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={ref} className={`reveal reveal-up text-center mb-16 ${isVisible ? 'is-visible' : ''}`}>
          <p className="text-gold text-sm tracking-[0.4em] uppercase mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Notre Carte
          </p>
          <h2 className="text-cream text-5xl md:text-6xl mb-2" style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 300 }}>
            お品書き
          </h2>
          <h3 className="text-cream/90 text-3xl md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}>
            Le Menu
          </h3>
          <div className="jp-divider max-w-xs mx-auto mt-6 text-gold/40 text-sm">✦</div>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 text-sm tracking-wide transition-all duration-500 border ${
                activeCategory === cat
                  ? 'border-gold text-ink bg-gold'
                  : 'border-gold/20 text-cream/60 hover:border-gold/50 hover:text-cream'
              }`}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1rem' }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item, i) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="menu-card group cursor-pointer relative bg-ink-light/50 border border-gold/10 hover:border-gold/30 transition-colors duration-500"
              style={{
                opacity: 0,
                animation: `slideUpFade 0.8s ease ${i * 0.08}s forwards`,
              }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="card-image w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-light via-ink-light/20 to-transparent" />
                <span className="absolute top-4 right-4 glass-light px-3 py-1 text-gold text-xs tracking-[0.15em] uppercase" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {item.price}
                </span>
              </div>
              <div className="p-6">
                <p className="text-gold/60 text-xs tracking-[0.2em] mb-1" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                  {item.nameJp}
                </p>
                <h4 className="text-cream text-xl mb-2 group-hover:text-gold transition-colors duration-300" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}>
                  {item.name}
                </h4>
                <p className="text-cream/50 text-sm leading-relaxed line-clamp-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {item.description}
                </p>
              </div>
              {/* Hover overlay line */}
              <span className="absolute bottom-0 left-0 h-px bg-gold w-0 group-hover:w-full transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>

      {/* Dish detail modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-8"
          style={{ background: 'rgba(10, 10, 10, 0.85)', backdropFilter: 'blur(8px)' }}
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-3xl w-full glass max-h-[90vh] overflow-y-auto"
            style={{ animation: 'scaleIn 0.5s ease forwards' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 text-cream/60 hover:text-gold transition-colors p-2"
            >
              <X size={24} />
            </button>
            <div className="relative h-72 md:h-96 overflow-hidden">
              <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-gold text-sm tracking-[0.2em] mb-1" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                  {selectedItem.nameJp}
                </p>
                <h3 className="text-cream text-3xl md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}>
                  {selectedItem.name}
                </h3>
              </div>
            </div>
            <div className="p-8">
              <p className="text-cream/70 text-lg leading-relaxed mb-8" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {selectedItem.description}
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-gold text-xs tracking-[0.2em] uppercase mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Ingrédients
                  </p>
                  <ul className="space-y-1.5">
                    {selectedItem.ingredients.map((ing) => (
                      <li key={ing} className="text-cream/60 text-sm flex items-center gap-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        <span className="w-1 h-1 rounded-full bg-gold/50" />
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-gold text-xs tracking-[0.2em] uppercase mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Allergènes
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedItem.allergens.length > 0 ? (
                      selectedItem.allergens.map((a) => (
                        <span key={a} className="px-3 py-1 border border-shu/30 text-shu-bright/80 text-xs tracking-wide" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                          {a}
                        </span>
                      ))
                    ) : (
                      <span className="text-cream/40 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Aucun allergène connu
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gold/15">
                <span className="text-cream/50 text-sm tracking-[0.2em] uppercase" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Prix
                </span>
                <span className="text-gradient-gold text-3xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}>
                  {selectedItem.price}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
