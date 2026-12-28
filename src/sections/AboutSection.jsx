import { MapPin, Sparkles, Handshake } from 'lucide-react';
import { aboutData, siteInfo } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';

const pillarIcons = [Sparkles, Handshake, MapPin];

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-ivory py-20 sm:py-28 scroll-mt-20"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Framed Authentic Kerala Temple Padippura Imagery */}
          <RevealSection className="lg:col-span-5">
            <div className="relative">
              <div
                className="pointer-events-none absolute -inset-3 rounded-2xl border border-gold/40"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-xl shadow-sanctum bg-maroon-dark">
                <img
                  src={siteInfo.exteriorImage}
                  alt={t(siteInfo.templeName)}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-dark/90 via-maroon-dark/45 to-transparent p-5 text-ivory">
                  <p className="font-display text-sm sm:text-base font-bold text-gold-light">
                    {siteInfo.templeName.ml}
                  </p>
                  <p className="text-xs text-ivory/85 mt-0.5">
                    {t(siteInfo.fullAddress)}
                  </p>
                </div>
              </div>
            </div>
          </RevealSection>

          {/* Right: Editorial Temple Story & 3 Sacred Pillars */}
          <RevealSection delay={0.1} className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-maroon leading-[1.38]">
                {t(aboutData.heading)}
              </h2>
              <p className="mt-3 font-serif text-xl sm:text-2xl text-burgundy font-medium leading-[1.6]">
                {t(aboutData.lead)}
              </p>
            </div>

            <div className="w-24 h-[2px] bg-gradient-to-r from-gold via-gold-dark to-transparent" aria-hidden="true" />

            <div className="space-y-4 text-base sm:text-[1.05rem] text-charcoal-soft leading-[1.9] max-w-[65ch]">
              {aboutData.paragraphs.map((para, idx) => (
                <p key={idx}>{t(para)}</p>
              ))}
            </div>

            {/* 3 Architectural Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {aboutData.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx] || Sparkles;
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-sandstone bg-ivory-pure p-5 shadow-softCard transition-colors hover:border-gold"
                  >
                    <Icon className="h-5 w-5 text-gold-dark mb-3" aria-hidden="true" />
                    <h3 className="font-display text-sm sm:text-[0.95rem] font-bold text-maroon leading-[1.5]">
                      {t(pillar.title)}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-charcoal-muted leading-[1.75]">
                      {t(pillar.detail)}
                    </p>
                  </div>
                );
              })}
            </div>
          </RevealSection>
        </div>

        <OrnamentDivider className="mt-16 sm:mt-20" />
      </div>
    </section>
  );
}
