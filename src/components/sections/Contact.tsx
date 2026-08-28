import { useState } from 'react';
import { useReveal } from '@/hooks/useScroll';
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';
import { restaurant } from '@/data/restaurant';

export default function Contact() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-32 md:py-48 overflow-hidden" style={{ background: 'var(--color-ink)' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={ref} className={`reveal reveal-up text-center mb-16 ${isVisible ? 'is-visible' : ''}`}>
          <p className="text-gold text-sm tracking-[0.4em] uppercase mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Contact
          </p>
          <h2 className="text-cream text-5xl md:text-6xl mb-2" style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 300 }}>
            連絡先
          </h2>
          <h3 className="text-cream/90 text-3xl md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}>
            Nous Contacter
          </h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info side */}
          <div className={`reveal reveal-left ${isVisible ? 'is-visible' : ''}`}>
            <div className="space-y-8">
              <ContactItem icon={MapPin} label="Adresse" value={restaurant.address} />
              <ContactItem icon={Phone} label="Téléphone" value={restaurant.phone} />
              <ContactItem icon={Mail} label="Email" value={restaurant.email} />
              <div className="border-t border-gold/15 pt-8">
                <div className="flex items-center gap-3 mb-4">
                  <Clock size={20} className="text-gold" />
                  <p className="text-gold text-xs tracking-[0.2em] uppercase" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Horaires
                  </p>
                </div>
                <div className="space-y-2">
                  {restaurant.hours.map((h) => (
                    <div key={h.day} className="flex justify-between text-cream/60 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      <span>{h.day}</span>
                      <span className="text-cream/80">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Social */}
              <div className="border-t border-gold/15 pt-8">
                <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Suivez-nous
                </p>
                <div className="flex gap-4">
                  {restaurant.social.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      className="px-5 py-2 border border-gold/20 text-cream/60 hover:border-gold/50 hover:text-gold transition-colors duration-300 text-sm tracking-wide"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {s.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Form side */}
          <div className={`reveal reveal-right ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '0.15s' }}>
            {sent ? (
              <div className="glass p-12 text-center h-full flex flex-col justify-center" style={{ animation: 'scaleIn 0.5s ease forwards' }}>
                <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center border border-gold/40 rounded-full">
                  <Check size={28} className="text-gold" />
                </div>
                <h4 className="text-cream text-2xl mb-3" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}>
                  Message envoyé
                </h4>
                <p className="text-cream/60" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Nous vous répondrons dans les plus brefs délais.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass p-8 md:p-10 space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="text-left">
                    <label className="block text-gold/70 text-xs tracking-[0.2em] uppercase mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      Nom *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="contact-input"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div className="text-left">
                    <label className="block text-gold/70 text-xs tracking-[0.2em] uppercase mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="contact-input"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>
                <div className="text-left">
                  <label className="block text-gold/70 text-xs tracking-[0.2em] uppercase mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="contact-input"
                    placeholder="+33 ..."
                  />
                </div>
                <div className="text-left">
                  <label className="block text-gold/70 text-xs tracking-[0.2em] uppercase mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Message *
                  </label>
                  <textarea
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={4}
                    className="contact-input resize-none"
                    placeholder="Votre message..."
                  />
                </div>
                <button
                  type="submit"
                  className="magnetic-btn group relative w-full py-4 overflow-hidden border border-gold/40 text-cream tracking-[0.2em] text-sm uppercase flex items-center justify-center gap-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1rem' }}
                >
                  <span className="relative z-10 flex items-center gap-2 transition-colors duration-500 group-hover:text-ink">
                    <Send size={16} />
                    Envoyer le message
                  </span>
                  <span className="absolute inset-0 bg-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .contact-input {
          width: 100%;
          background: rgba(10, 10, 10, 0.5);
          border: 1px solid rgba(201, 169, 97, 0.15);
          color: var(--color-cream);
          padding: 0.75rem 1rem;
          font-family: 'Cormorant Garamond', serif;
          font-size: 1rem;
          transition: border-color 0.3s ease;
          outline: none;
        }
        .contact-input:focus {
          border-color: var(--color-gold);
        }
        .contact-input::placeholder {
          color: rgba(245, 240, 232, 0.3);
        }
      `}</style>
    </section>
  );
}

function ContactItem({ icon: Icon, label, value }: { icon: typeof MapPin; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center border border-gold/20">
        <Icon size={20} className="text-gold" />
      </div>
      <div>
        <p className="text-gold/70 text-xs tracking-[0.2em] uppercase mb-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          {label}
        </p>
        <p className="text-cream/80 text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          {value}
        </p>
      </div>
    </div>
  );
}
