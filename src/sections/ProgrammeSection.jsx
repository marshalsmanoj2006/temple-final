import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, Clock, Info } from 'lucide-react';
import { festivalData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';

export default function ProgrammeSection() {
  const { lang, t } = useLanguage();
  const [selectedDayId, setSelectedDayId] = useState(festivalData.days[0].id);

  const selectedDay =
    festivalData.days.find((d) => d.id === selectedDayId) || festivalData.days[0];

  return (
    <section
      id="programmes"
      className="relative bg-ivory py-20 sm:py-28 scroll-mt-28"
    >
      <div className="site-container">
        <RevealSection className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-maroon leading-[1.38]">
            {lang === 'ml' ? 'ഉത്സവ പരിപാടികൾ' : 'Festival Programme'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-charcoal-soft leading-[1.85]">
            {lang === 'ml'
              ? 'താലപ്പൊലി മഹോത്സവം 2027 — ആറ് ദിവസത്തെ പരിപാടി വിവരങ്ങൾ (2027 ജനുവരി 26 – 31 / മകരം 12 – 17).'
              : 'Six-day schedule for Thalappoli Mahotsavam 2027 (January 26 – 31 / Makaram 12 – 17).'}
          </p>
        </RevealSection>

        {/* Six Interactive Day Selectors */}
        <div
          role="tablist"
          aria-label={lang === 'ml' ? 'ഉത്സവ ദിവസങ്ങൾ' : 'Festival Days'}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3 max-w-5xl mx-auto"
        >
          {festivalData.days.map((day) => {
            const active = day.id === selectedDay.id;
            return (
              <button
                key={day.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`panel-${day.id}`}
                id={`tab-${day.id}`}
                onClick={() => setSelectedDayId(day.id)}
                className={`relative overflow-hidden rounded-2xl border px-3.5 py-4 text-left transition-all duration-300 ${
                  active
                    ? 'border-gold bg-maroon text-ivory shadow-sanctum'
                    : 'border-sandstone bg-ivory-pure text-charcoal hover:border-gold hover:bg-ivory-warm'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeProgrammeDayGlow"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-gold-dark via-gold-light to-gold-dark"
                  />
                )}
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`block text-[11px] font-semibold ${
                      active ? 'text-gold-light' : 'text-gold-dark'
                    }`}
                  >
                    {lang === 'ml' ? `ദിവസം ${day.dayNumber}` : `Day ${day.dayNumber}`}
                  </span>
                  {day.isMainDay && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        active
                          ? 'bg-gold text-maroon-dark'
                          : 'bg-vermilion/15 text-vermilion border border-vermilion/30'
                      }`}
                    >
                      {lang === 'ml' ? 'പ്രധാനം' : 'Main'}
                    </span>
                  )}
                </div>
                <span className="mt-1 block font-display text-sm sm:text-base font-extrabold leading-[1.35]">
                  {t(day.gregorian)}
                </span>
                <span
                  className={`mt-0.5 block text-xs ${
                    active ? 'text-ivory/80' : 'text-charcoal-muted'
                  }`}
                >
                  {t(day.malayalamMonth)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Day Details Panel */}
        <div className="mt-8 max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDay.id}
              id={`panel-${selectedDay.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${selectedDay.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="rounded-3xl border border-sandstone bg-ivory-pure p-6 sm:p-10 shadow-editorial"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sandstone/70 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-maroon text-gold-light">
                    <CalendarDays className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-maroon leading-[1.38]">
                      {t(selectedDay.gregorian)} — {t(selectedDay.malayalamMonth)}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal-muted">
                      {lang === 'ml'
                        ? 'താലപ്പൊലി മഹോത്സവം 2027'
                        : 'Thalappoli Mahotsavam 2027'}
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                    selectedDay.isMainDay
                      ? 'bg-vermilion/12 text-vermilion border border-vermilion/35'
                      : selectedDay.confirmed
                        ? 'bg-forest/10 text-forest border border-forest/20'
                        : 'bg-gold/15 text-gold-dark border border-gold/40'
                  }`}
                >
                  {selectedDay.isMainDay
                    ? lang === 'ml'
                      ? 'പ്രധാന ഉത്സവ ദിനം • ചോമപ്പൻ കൊത്ത്'
                      : 'Main Festival Day • Chomappan Kothu'
                    : selectedDay.confirmed
                      ? lang === 'ml'
                        ? 'സ്ഥിരീകരിച്ച ഉത്സവാരംഭ വിവരങ്ങൾ'
                        : 'Confirmed Opening Schedule'
                      : lang === 'ml'
                        ? 'ഉടൻ അപ്ഡേറ്റ് ചെയ്യും'
                        : 'Pending Publication'}
                </span>
              </div>

              {selectedDay.confirmed && selectedDay.events.length > 0 ? (
                <div className="mt-6 divide-y divide-sandstone/60">
                  {selectedDay.events.map((event, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 py-5 first:pt-2 last:pb-0"
                    >
                      <div className="inline-flex w-fit items-center gap-2 rounded-full bg-maroon/8 border border-maroon/15 px-4 py-1.5 text-sm font-bold text-maroon shrink-0 sm:min-w-[140px] sm:justify-center">
                        <Clock className="h-4 w-4 text-gold-dark shrink-0" aria-hidden="true" />
                        <span>{t(event.time)}</span>
                      </div>
                      <p className="text-base sm:text-lg font-medium text-charcoal leading-[1.8]">
                        {t(event.description)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-8 rounded-2xl border border-dashed border-gold/55 bg-ivory-warm/75 px-6 py-10 text-center">
                  <Info
                    className="mx-auto h-7 w-7 text-gold-dark mb-3"
                    aria-hidden="true"
                  />
                  <p className="font-display text-lg sm:text-xl font-bold text-maroon">
                    {t(festivalData.programmePendingText)}
                  </p>
                  {lang === 'ml' && (
                    <p className="mt-2 font-latin text-xs sm:text-sm text-charcoal-muted">
                      {festivalData.programmePendingText.en}
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <OrnamentDivider className="mt-16 sm:mt-20" />
      </div>
    </section>
  );
}
