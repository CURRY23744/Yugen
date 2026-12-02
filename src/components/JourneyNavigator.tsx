import { useEffect, useState } from 'react';
import { navLinks } from '@/data/restaurant';
import { useScrollProgress } from '@/hooks/useScroll';

export default function JourneyNavigator() {
  const progress = useScrollProgress();
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((section): section is HTMLElement => section !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.2, 0.5, 0.8] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navigateTo = (href: string) => {
    const section = document.querySelector(href);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    section?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <>
      <div className="journey-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <nav className="journey-rail" aria-label="Étapes de la visite">
        {navLinks.map((link) => {
          const id = link.href.slice(1);
          const isActive = activeSection === id;
          return (
            <button
              key={link.href}
              type="button"
              onClick={() => navigateTo(link.href)}
              className={`journey-rail__step${isActive ? ' is-active' : ''}`}
              aria-label={`Aller à la section ${link.label}`}
              aria-current={isActive ? 'location' : undefined}
            >
              <span className="journey-rail__label">{link.label}</span>
              <span className="journey-rail__dot" />
            </button>
          );
        })}
      </nav>
    </>
  );
}
