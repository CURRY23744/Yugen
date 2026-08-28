import { useEffect, useState } from 'react';

export default function Loader() {
  const [done, setDone] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFadeOut(true), 2200);
    const t2 = setTimeout(() => setDone(true), 3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (done) return null;

  return (
    <div
      className="loader-screen"
      style={{
        opacity: fadeOut ? 0 : 1,
        transition: 'opacity 0.8s ease',
      }}
    >
      <div className="flex flex-col items-center gap-8">
        <div
          className="text-center"
          style={{ animation: 'loaderReveal 1.5s ease forwards' }}
        >
          <p
            className="text-cream/40 text-sm tracking-[0.4em] mb-3 uppercase"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Bienvenue
          </p>
          <h1
            className="text-6xl md:text-7xl text-cream"
            style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 300 }}
          >
            幽玄
          </h1>
          <p
            className="text-gradient-gold text-2xl md:text-3xl mt-2 tracking-[0.15em]"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
          >
            YŪGEN
          </p>
        </div>
        <div className="w-48 loader-bar" />
        <p
          className="text-cream/30 text-xs tracking-[0.3em] uppercase"
          style={{ animation: 'fadeInUp 1s ease 0.8s both' }}
        >
          Préparation de l'expérience
        </p>
      </div>
    </div>
  );
}
