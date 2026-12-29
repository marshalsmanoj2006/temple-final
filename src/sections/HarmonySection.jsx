import { Handshake, HeartHandshake, Landmark, Shield, Users } from 'lucide-react';
import { harmonyData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';

const communityIconMap = {
  Landmark,
  Handshake,
  Shield,
  Users,
  HeartHandshake,
};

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
        </RevealSection>

        <OrnamentDivider light className="my-12 sm:my-14" />

        {/* Participating Communities — Symmetrical 5-Card Showcase Grid */}
        <RevealSection delay={0.08}>
          <div className="text-center mb-8">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-gold-light">
              {lang === 'ml'
                ? 'ഉത്സവത്തിൽ പങ്കുചേരുന്ന വിഭാഗങ്ങൾ'
                : 'Participating Communities & Custodians'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5 max-w-6xl mx-auto">
            {harmonyData.communities.map((community, idx) => {
              const Icon = communityIconMap[community.icon] || Users;
              // Top 3 cards span 2 cols each (6 cols); bottom 2 cards span 3 cols each (6 cols) for symmetrical alignment
              const spanClass =
                idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

              return (
                <article
                  key={community.id}
                  className={`${spanClass} group relative overflow-hidden rounded-2xl border border-gold/35 bg-forest-dark/70 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-forest-dark/90 shadow-sanctum`}
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/45 bg-gold/15 text-gold-light transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-display text-lg sm:text-xl font-bold text-gold-light leading-[1.4]">
                        {t(community.name)}
                      </h4>
                      <p className="mt-1.5 text-sm sm:text-[0.94rem] text-ivory/88 leading-[1.8]">
                        {t(community.role)}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 5 Woven Harmony Pillars */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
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
