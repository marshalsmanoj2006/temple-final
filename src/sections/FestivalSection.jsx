import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Handshake,
  Flag,
  Sparkles,
  Flame,
  Landmark,
  BookOpen,
  Mic2,
  Music,
  Utensils,
  Award,
  Sun,
  Star,
  Calendar,
  ZoomIn,
  X,
} from 'lucide-react';
import { festivalData, siteInfo } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import CountdownTimer from '../components/CountdownTimer';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';

const highlightIconMap = {
  Handshake,
  Flag,
  Sparkles,
  Flame,
  Landmark,
  BookOpen,
  Mic2,
  Music,
  Utensils,
  Award,
  Sun,
  Star,
};

export default function FestivalSection() {
  const { lang, t } = useLanguage();
  const [posterZoom, setPosterZoom] = useState(false);

  const scrollToProgrammes = () => {
    document.getElementById('programmes')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="festival"
      className="relative overflow-hidden bg-temple-maroon text-ivory py-20 sm:py-28 scroll-mt-28"
    >
      {/* Subtle Architectural Lattice Overlay */}
      <div className="temple-lattice pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-gold/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="site-container relative z-10">
        {/* Top Cinematic Festival Feature: Poster + Typography + Countdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Official Festival Poster in Antique Gold Museum Frame */}
          <RevealSection className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md group">
              <div
                className="pointer-events-none absolute -inset-3 rounded-2xl border border-gold/40 transition-colors duration-500 group-hover:border-gold-light/70"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => setPosterZoom(true)}
                aria-label={
                  lang === 'ml'
                    ? 'ഔദ്യോഗിക ഉത്സവ പോസ്റ്റർ വലുതാക്കി കാണുക'
                    : 'View official festival poster full screen'
                }
                className="relative block w-full overflow-hidden rounded-xl border border-gold/60 bg-maroon-dark shadow-sanctum text-left"
              >
                <img
                  src={festivalData.posterImage}
                  alt={t(festivalData.title)}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-maroon-dark/85 border border-gold/50 px-3.5 py-1.5 text-xs font-semibold text-gold-light backdrop-blur-md">
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'ml' ? 'പോസ്റ്റർ കാണുക' : 'Inspect Poster'}</span>
                </span>
              </button>
            </div>
          </RevealSection>

          {/* Right: Monumental Festival Typography, Dates, Countdown & CTA */}
          <RevealSection delay={0.1} className="lg:col-span-7 space-y-6">
            {/* Dual-Deity Crest */}
            <div className="inline-flex items-center gap-3 rounded-full border border-gold/35 bg-maroon-dark/60 pr-4 pl-1.5 py-1.5 backdrop-blur-md">
              <img
                src={siteInfo.emblemImage}
                alt={t(siteInfo.templeName)}
                className="h-9 w-9 rounded-full border border-gold object-cover"
              />
              <span className="text-xs sm:text-sm font-medium text-gold-light">
                {siteInfo.templeName.ml}
              </span>
            </div>

            <div>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-black text-ivory leading-[1.32]">
                {t(festivalData.title)}
              </h2>
              <p className="mt-3 font-manjari text-base sm:text-xl text-gold-pale/95 leading-[1.8] max-w-2xl">
                {t(festivalData.tagline)}
              </p>
            </div>

            {/* Animated Prominent Festival Dates Panel */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-2xl border border-gold/45 bg-gradient-to-r from-burgundy/80 via-maroon-dark/80 to-burgundy/70 p-5 sm:p-6 shadow-goldGlow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/45 bg-gold/15 text-gold-light">
                    <Calendar className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-xl sm:text-2xl font-extrabold text-gold-light leading-[1.4]">
                      {festivalData.datesMalayalam}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-ivory/90 mt-0.5">
                      {festivalData.malayalamCalendarDates}
                    </p>
                  </div>
                </div>
                <div className="sm:text-right border-t sm:border-t-0 sm:border-l border-gold/25 pt-3 sm:pt-0 sm:pl-5">
                  <p className="font-serif text-lg sm:text-xl font-semibold text-gold-pale tracking-wide">
                    {festivalData.datesEnglish}
                  </p>
                  <p className="text-xs text-ivory/70">
                    {lang === 'ml' ? 'ആറ് ദിവസത്തെ മഹോത്സവം' : 'Six Sacred Days'}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Live Precision Countdown */}
            <CountdownTimer />

            {/* Dedicated Programme & Invitation Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={scrollToProgrammes}
                className="btn-gold"
              >
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'ml' ? 'പരിപാടികൾ കാണുക' : 'View Festival Programme'}
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById('invitation')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="btn-ghost-gold"
              >
                <span>
                  {lang === 'ml' ? 'ക്ഷണക്കത്ത് വായിക്കുക' : 'Read Official Invitation'}
                </span>
              </button>
            </div>
          </RevealSection>
        </div>

        <OrnamentDivider light className="my-16 sm:my-20" />

        {/* Festival Rituals & Stage Programs — Two Distinct Sub-sections */}
        <RevealSection>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-ivory leading-[1.4]">
              {lang === 'ml'
                ? 'മഹോത്സവം — പ്രധാന ചടങ്ങുകളും പരിപാടികളും'
                : 'Festival Rituals & Programs'}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-gold-pale/85">
              {lang === 'ml'
                ? 'താലപ്പൊലി മഹോത്സവം 2027-ന്റെ ഭാഗമായുള്ള ക്ഷേത്ര ചടങ്ങുകളും സ്റ്റേജ് കലാപരിപാടികളും.'
                : 'Core temple rituals and stage cultural programs of Thalappoli Mahotsavam 2027.'}
            </p>
          </div>

          <div className="space-y-12 sm:space-y-16">
            {/* Sub-section 1: ക്ഷേത്ര ചടങ്ങുകൾ (Temple Rituals) */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-gold/25 pb-4 mb-6">
                <div>
                  <h4 className="font-display text-xl sm:text-2xl font-extrabold text-gold-light leading-[1.4]">
                    {t(festivalData.ritualHighlights.title)}
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm text-ivory/75">
                    {t(festivalData.ritualHighlights.subtitle)}
                  </p>
                </div>
                <span className="inline-flex w-fit items-center rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 text-xs font-semibold text-gold-light">
                  {lang === 'ml'
                    ? `${festivalData.ritualHighlights.items.length} പ്രധാന ചടങ്ങുകൾ`
                    : `${festivalData.ritualHighlights.items.length} Sacred Rituals`}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {festivalData.ritualHighlights.items.map((item, idx) => {
                  const Icon = highlightIconMap[item.icon] || Sparkles;

                  if (item.featured) {
                    return (
                      <div
                        key={item.id}
                        className="group relative sm:col-span-2 lg:col-span-4 overflow-hidden rounded-2xl border-2 border-gold bg-gradient-to-r from-burgundy/95 via-maroon-dark/95 to-burgundy/90 p-6 sm:p-7 shadow-goldGlow transition-all duration-300 hover:border-gold-light"
                      >
                        <div
                          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-gold-light to-transparent"
                          aria-hidden="true"
                        />
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                          <div className="space-y-3 max-w-3xl">
                            <div className="flex flex-wrap items-center gap-3">
                              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold bg-gold/25 text-gold-light shadow-goldGlow">
                                <Icon className="h-5 w-5" aria-hidden="true" />
                              </span>
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-gold/20 px-3.5 py-1 text-xs sm:text-sm font-bold text-gold-light">
                                <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>{t(item.dateBadge)}</span>
                              </span>
                              <span className="font-serif text-sm font-semibold text-gold/80">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                            </div>

                            <h5 className="font-display text-2xl sm:text-3xl font-black text-ivory leading-[1.35]">
                              {t(item.title)}
                            </h5>

                            <p className="text-sm sm:text-base text-gold-pale/95 leading-[1.85]">
                              {t(item.note)}
                            </p>
                          </div>

                          {item.targetSection && (
                            <div className="shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  document
                                    .getElementById(item.targetSection)
                                    ?.scrollIntoView({ behavior: 'smooth' })
                                }
                                className="btn-gold !py-2.5 !px-5 text-xs sm:text-sm"
                              >
                                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                                <span>
                                  {lang === 'ml' ? 'ചടങ്ങിനെക്കുറിച്ച് അറിയാം' : 'Explore Ritual'}
                                </span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={item.id}
                      className="group relative flex flex-col justify-between rounded-2xl border border-gold/30 bg-maroon-dark/55 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-burgundy/60"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/40 bg-gold/15 text-gold-light transition-transform duration-300 group-hover:scale-105">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="font-serif text-sm font-semibold text-gold/65">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <h5 className="font-display text-base sm:text-[1.04rem] font-bold text-ivory leading-[1.45]">
                          {t(item.title)}
                        </h5>
                        <p className="mt-2 text-xs sm:text-[0.84rem] text-ivory/80 leading-[1.78]">
                          {t(item.note)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sub-section 2: സ്റ്റേജ് & കലാപരിപാടികൾ (Stage & Cultural Programs) */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-gold/25 pb-4 mb-6">
                <div>
                  <h4 className="font-display text-xl sm:text-2xl font-extrabold text-gold-light leading-[1.4]">
                    {t(festivalData.stageHighlights.title)}
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm text-ivory/75">
                    {t(festivalData.stageHighlights.subtitle)}
                  </p>
                </div>
                <span className="inline-flex w-fit items-center rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 text-xs font-semibold text-gold-light">
                  {lang === 'ml'
                    ? `${festivalData.stageHighlights.items.length} പരിപാടികൾ`
                    : `${festivalData.stageHighlights.items.length} Programs`}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {festivalData.stageHighlights.items.map((item, idx) => {
                  const Icon = highlightIconMap[item.icon] || Sparkles;
                  return (
                    <div
                      key={item.id}
                      className="group relative flex flex-col justify-between rounded-2xl border border-gold/30 bg-maroon-dark/55 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-burgundy/60"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/40 bg-gold/15 text-gold-light transition-transform duration-300 group-hover:scale-105">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="font-serif text-sm font-semibold text-gold/65">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <h5 className="font-display text-base sm:text-[1.04rem] font-bold text-ivory leading-[1.45]">
                          {t(item.title)}
                        </h5>
                        <p className="mt-2 text-xs sm:text-[0.84rem] text-ivory/80 leading-[1.78]">
                          {t(item.note)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </RevealSection>

        {/* Separate Featured Spread: Complete History of Orkkatteri Chanda */}
        <RevealSection delay={0.1} className="mt-16 sm:mt-24">
          <div className="relative overflow-hidden rounded-3xl border border-gold/45 bg-temple-forest shadow-sanctum">
            {/* Top Split Header + Authentic Night Photo */}
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch border-b border-gold/25">
              <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px]">
                <img
                  src={festivalData.chantha.image}
                  alt={t(festivalData.chantha.title)}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-forest-dark/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-4">
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/50 bg-gold/15 px-4 py-1.5 text-xs sm:text-sm font-semibold text-gold-light">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {lang === 'ml'
                      ? festivalData.chantha.datesMalayalam
                      : festivalData.chantha.datesEnglish}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-ivory leading-[1.38]">
                  {t(festivalData.chantha.title)}
                </h3>

                <p className="text-sm sm:text-base text-gold-pale/95 font-medium leading-[1.75]">
                  {t(festivalData.chantha.subtitle)}
                </p>

                <div className="pt-2 flex flex-wrap gap-3">
                  <span className="inline-flex items-center rounded-xl border border-gold/45 bg-forest-dark/70 px-4 py-2 text-xs sm:text-sm font-bold text-gold-light">
                    {lang === 'ml'
                      ? 'ഏറാമല ഗ്രാമപഞ്ചായത്ത് നേതൃത്വം'
                      : 'Led by Eramala Grama Panchayat'}
                  </span>
                  <span className="inline-flex items-center rounded-xl border border-gold bg-gold/20 px-4 py-2 text-xs sm:text-sm font-extrabold text-gold-light">
                    {lang === 'ml'
                      ? '28.5% വരുമാന വിഹിതം ക്ഷേത്ര കമ്മിറ്റിക്ക്'
                      : '28.5% Annual Revenue Share to Temple'}
                  </span>
                </div>
              </div>
            </div>

            {/* 3 Historical Milestones of Orkkatteri Chanda */}
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {festivalData.chantha.historyPoints.map((point, idx) => (
                  <article
                    key={point.id}
                    className="flex flex-col rounded-2xl border border-gold/30 bg-forest-dark/65 p-6 backdrop-blur-sm transition-colors hover:border-gold/70"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className="inline-flex items-center rounded-full border border-gold/40 bg-gold/15 px-3 py-0.5 text-[11px] sm:text-xs font-bold text-gold-light">
                        {t(point.badge)}
                      </span>
                      <span className="font-serif text-sm font-semibold text-gold/70">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h4 className="font-display text-lg sm:text-[1.15rem] font-bold text-ivory leading-[1.45]">
                      {t(point.title)}
                    </h4>
                    <p className="mt-2.5 text-sm text-ivory/85 leading-[1.88]">
                      {t(point.text)}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </RevealSection>
      </div>

      {/* Fullscreen Official Poster Lightbox */}
      <AnimatePresence>
        {posterZoom && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t(festivalData.title)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPosterZoom(false)}
            className="no-print fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/92 p-4 sm:p-8 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setPosterZoom(false)}
              aria-label={lang === 'ml' ? 'അടയ്ക്കുക' : 'Close'}
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-maroon-dark/80 text-gold-light hover:bg-gold/20"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              src={festivalData.posterImage}
              alt={t(festivalData.title)}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-full rounded-xl border border-gold/50 shadow-sanctum object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
