import { Handshake } from 'lucide-react';
import { harmonyData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';

export default function HarmonySection() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="harmony"
      className="relative overflow-hidden bg-temple-forest text-ivory py-24 sm:py-32 scroll-mt-28"
    >
      <div
        className="temple-lattice pointer-events-none absolute inset-0 opacity-30"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-80 w-[44rem] rounded-full bg-gold/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="site-container relative z-10">
        <RevealSection className="max-w-4xl mx-auto text-center">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-gold/55 bg-gold/15 text-gold-light shadow-goldGlow">
            <Handshake className="h-7 w-7" aria-hidden="true" />
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-black text-ivory leading-[1.35]">
            {t(harmonyData.heading)}
          </h2>

          <p className="mt-5 text-base sm:text-lg text-ivory/90 leading-[1.92] max-w-3xl mx-auto">
            {t(harmonyData.subtitle)}
          </p>

          {/* Centerpiece Emotional Pull-Quote */}
          <blockquote className="mt-8 sm:mt-10 rounded-3xl border border-gold/40 bg-forest-dark/65 px-6 py-7 sm:px-12 sm:py-9 backdrop-blur-md shadow-sanctum">
            <p className="font-display text-xl sm:text-3xl font-bold text-gold-light leading-[1.6]">
              {t(harmonyData.quote)}
            </p>
            <footer className="mt-3 text-xs sm:text-sm text-ivory/75">
              {lang === 'ml'
                ? 'ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രം • താലപ്പൊലി മഹോത്സവം'
                : 'Orkkatteri Sree Shiva Bhagavathi Temple • Thalappoli Mahotsavam'}
            </footer>
          </blockquote>

          <OrnamentDivider light className="my-10" />

          {/* 5 Woven Harmony Pillars */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {harmonyData.values.map((val, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-forest-dark/70 px-5 py-2 text-xs sm:text-sm font-semibold text-gold-pale"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                <span>{t(val)}</span>
              </span>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
