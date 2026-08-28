import { useState } from 'react';
import { useReveal } from '@/hooks/useScroll';
import { Check } from 'lucide-react';

export default function Reservation() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    date: '',
    time: '',
    guests: '2',
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section id="reservation" className="relative py-32 md:py-48 overflow-hidden" style={{ background: 'var(--color-ink-soft)' }}>
      {/* Background image */}
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.pexels.com/photos/13869874/pexels-photo-13869874.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'var(--color-ink-soft)' }} />
      </div>

      <div className="relative max-w-5xl mx-auto px-6">
        <div ref={ref} className={`reveal reveal-up text-center mb-12 ${isVisible ? 'is-visible' : ''}`}>
          <p className="text-gold text-sm tracking-[0.4em] uppercase mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Réservation
          </p>
          <h2 className="text-cream text-5xl md:text-6xl mb-2" style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 300 }}>
            ご予約
          </h2>
          <h3 className="text-cream/90 text-3xl md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}>
            Réserver une Table
          </h3>
        </div>

        {submitted ? (
          <div
            className="glass p-12 text-center max-w-xl mx-auto"
            style={{ animation: 'scaleIn 0.6s ease forwards' }}
          >
            <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-gold/40 rounded-full">
              <Check size={32} className="text-gold" />
            </div>
            <h4 className="text-cream text-3xl mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}>
              Demande envoyée
            </h4>
            <p className="text-cream/60 text-lg leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Merci, {form.name || 'cher client'}. Nous vous contacterons très prochainement
              pour confirmer votre réservation.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setForm({ date: '', time: '', guests: '2', name: '', email: '', phone: '', message: '' });
              }}
              className="mt-8 text-gold text-sm tracking-[0.2em] uppercase hover:text-gold-bright transition-colors"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Nouvelle réservation
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className={`glass p-8 md:p-12 ${isVisible ? 'is-visible' : ''} reveal reveal-scale`}
            style={{ transitionDelay: '0.2s' }}
          >
            <div className="grid sm:grid-cols-3 gap-6 mb-6">
              <FormField label="Date" required>
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                  className="form-input"
                />
              </FormField>
              <FormField label="Heure" required>
                <input
                  type="time"
                  required
                  value={form.time}
                  onChange={(e) => handleChange('time', e.target.value)}
                  className="form-input"
                />
              </FormField>
              <FormField label="Personnes" required>
                <select
                  required
                  value={form.guests}
                  onChange={(e) => handleChange('guests', e.target.value)}
                  className="form-input"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n} className="bg-ink">{n} {n > 1 ? 'personnes' : 'personne'}</option>
                  ))}
                  <option value="8+" className="bg-ink">8+ personnes</option>
                </select>
              </FormField>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 mb-6">
              <FormField label="Nom" required>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Votre nom"
                  className="form-input"
                />
              </FormField>
              <FormField label="Email" required>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="votre@email.com"
                  className="form-input"
                />
              </FormField>
              <FormField label="Téléphone" required>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="+33 ..."
                  className="form-input"
                />
              </FormField>
            </div>

            <FormField label="Message (optionnel)">
              <textarea
                value={form.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Demandes particulières, allergies, occasion spéciale..."
                rows={3}
                className="form-input resize-none"
              />
            </FormField>

            <div className="text-center mt-8">
              <button
                type="submit"
                className="magnetic-btn group relative px-12 py-4 overflow-hidden text-ink tracking-[0.2em] text-sm uppercase"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1rem', background: 'var(--color-gold)' }}
              >
                <span className="relative z-10 transition-colors duration-500 group-hover:text-cream">
                  Réserver une table
                </span>
                <span className="absolute inset-0 bg-shu scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
              </button>
            </div>
          </form>
        )}
      </div>

      <style>{`
        .form-input {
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
        .form-input:focus {
          border-color: var(--color-gold);
        }
        .form-input::placeholder {
          color: rgba(245, 240, 232, 0.3);
        }
        .form-input option {
          background: var(--color-ink);
        }
      `}</style>
    </section>
  );
}

function FormField({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="text-left">
      <label className="block text-gold/70 text-xs tracking-[0.2em] uppercase mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
        {label} {required && <span className="text-shu/60">*</span>}
      </label>
      {children}
    </div>
  );
}
