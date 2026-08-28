import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { galleryImages } from '@/data/restaurant';
import { useReveal } from '@/hooks/useScroll';

export default function Gallery() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="gallery" className="relative py-32 md:py-48 overflow-hidden" style={{ background: 'var(--color-ink)' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={ref} className={`reveal reveal-up text-center mb-16 ${isVisible ? 'is-visible' : ''}`}>
          <p className="text-gold text-sm tracking-[0.4em] uppercase mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Galerie
          </p>
          <h2 className="text-cream text-5xl md:text-6xl mb-2" style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 300 }}>
            画廊
          </h2>
          <h3 className="text-cream/90 text-3xl md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}>
            Univers Visuel
          </h3>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[240px]">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`gallery-item relative cursor-pointer group ${img.span === 'lg' ? 'row-span-2' : ''} ${
                img.span === 'lg' && i % 3 === 0 ? 'col-span-2' : ''
              }`}
              onClick={() => setLightbox(img.url)}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'scale(1)' : 'scale(0.9)',
                transition: `all 0.7s ease ${i * 0.08}s`,
              }}
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-ink/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <ZoomIn size={28} className="text-gold" />
              </div>
              <div className="absolute inset-0 ring-1 ring-inset ring-gold/0 group-hover:ring-gold/30 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[2000] flex items-center justify-center p-4"
          style={{ background: 'rgba(10,10,10,0.92)', backdropFilter: 'blur(8px)' }}
          onClick={() => setLightbox(null)}
        >
          <button className="absolute top-6 right-6 text-cream/60 hover:text-gold transition-colors p-2">
            <X size={28} />
          </button>
          <img
            src={lightbox}
            alt="Gallery"
            className="max-w-full max-h-[90vh] object-contain"
            style={{ animation: 'scaleIn 0.5s ease forwards' }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
