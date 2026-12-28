import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Moon, Sparkles, Sun } from 'lucide-react';
import { poojaData, vazhipaduData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';

export default function OfferingsSection() {
  const { lang, t } = useLanguage();
  const [selectedCatId, setSelectedCatId] = useState(
    vazhipaduData.categories[0].id
  );

  const selectedCategory =
    vazhipaduData.categories.find((c) => c.id === selectedCatId) ||
    vazhipaduData.categories[0];

  return (
    <section
      id="offerings"
      className="relative bg-ivory py-20 sm:py-28 scroll-mt-20"
    >
      <div className="site-container space-y-20">
        {/* PART 1: POOJA TIMINGS */}
        <RevealSection>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-maroon leading-[1.38]">
              {t(poojaData.heading)}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-charcoal-muted">
              {lang === 'ml'
                ? 'Timings will be updated soon.'
                : 'നിത്യപൂജാ സമയങ്ങൾ ഉടൻ ചേർക്കുന്നതാണ്.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Morning */}
            <div className="rounded-3xl border border-sandstone bg-ivory-pure p-7 sm:p-8 shadow-editorial">
              <div className="flex items-center gap-3.5 border-b border-sandstone/70 pb-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/20 text-gold-dark">
                  <Sun className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-maroon">
                    {t(poojaData.morning.label)}
                  </h3>
                  <p className="text-xs text-charcoal-muted font-latin">
                    {lang === 'ml' ? 'Morning Darshan & Pooja' : 'രാവിലെ'}
                  </p>
                </div>
              </div>

              {poojaData.published && poojaData.morning.slots.length > 0 ? (
                <ul className="mt-5 divide-y divide-sandstone/60">
                  {poojaData.morning.slots.map((slot, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between gap-4 py-3 text-sm sm:text-base"
                    >
                      <span className="font-medium text-charcoal">{t(slot.name)}</span>
                      <span className="font-bold text-maroon tabular-nums">
                        {t(slot.time)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-dashed border-gold/55 bg-ivory-warm/70 px-5 py-6">
                  <Clock className="h-5 w-5 text-gold-dark shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-display text-base sm:text-lg font-bold text-maroon">
                      {poojaData.morning.status.ml}
                    </p>
                    <p className="text-xs sm:text-sm text-charcoal-muted font-latin mt-0.5">
                      {poojaData.morning.status.en}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Evening */}
            <div className="rounded-3xl border border-sandstone bg-ivory-pure p-7 sm:p-8 shadow-editorial">
              <div className="flex items-center gap-3.5 border-b border-sandstone/70 pb-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-maroon/10 text-maroon">
                  <Moon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-maroon">
                    {t(poojaData.evening.label)}
                  </h3>
                  <p className="text-xs text-charcoal-muted font-latin">
                    {lang === 'ml' ? 'Evening Darshan & Pooja' : 'വൈകുന്നേരം'}
                  </p>
                </div>
              </div>

              {poojaData.published && poojaData.evening.slots.length > 0 ? (
                <ul className="mt-5 divide-y divide-sandstone/60">
                  {poojaData.evening.slots.map((slot, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between gap-4 py-3 text-sm sm:text-base"
                    >
                      <span className="font-medium text-charcoal">{t(slot.name)}</span>
                      <span className="font-bold text-maroon tabular-nums">
                        {t(slot.time)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-dashed border-gold/55 bg-ivory-warm/70 px-5 py-6">
                  <Clock className="h-5 w-5 text-gold-dark shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-display text-base sm:text-lg font-bold text-maroon">
                      {poojaData.evening.status.ml}
                    </p>
                    <p className="text-xs sm:text-sm text-charcoal-muted font-latin mt-0.5">
                      {poojaData.evening.status.en}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </RevealSection>

        <OrnamentDivider />

        {/* PART 2: VAZHIPADU / OFFERINGS (3 CATEGORIES — FUTURE-READY) */}
        <RevealSection>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-maroon leading-[1.38]">
              {t(vazhipaduData.heading)}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-charcoal-soft">
              {t(vazhipaduData.ratePlaceholder)}
            </p>
          </div>

          {/* Interactive 3 Category Selector */}
          <div
            role="tablist"
            aria-label={t(vazhipaduData.heading)}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-4xl mx-auto"
          >
            {vazhipaduData.categories.map((cat) => {
              const active = cat.id === selectedCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCatId(cat.id)}
                  className={`rounded-2xl border px-5 py-4 text-center font-display text-base sm:text-[1.02rem] font-bold transition-all duration-200 ${
                    active
                      ? 'border-gold bg-maroon text-gold-light shadow-sanctum'
                      : 'border-sandstone bg-ivory-pure text-charcoal hover:border-gold hover:bg-ivory-warm'
                  }`}
                >
                  {t(cat.title)}
                </button>
              );
            })}
          </div>

          {/* Offerings Ledger */}
          <div className="mt-7 max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden rounded-3xl border border-sandstone bg-ivory-pure shadow-editorial"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sandstone bg-ivory-warm/80 px-6 py-4">
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                    <h3 className="font-display text-lg font-bold text-maroon">
                      {t(selectedCategory.title)}
                    </h3>
                  </div>
                  <span className="rounded-full border border-gold/45 bg-ivory-pure px-3.5 py-1 text-xs font-semibold text-gold-dark">
                    {t(vazhipaduData.ratePlaceholder)}
                  </span>
                </div>

                {selectedCategory.items.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-sandstone/70 text-xs font-bold text-charcoal-muted">
                          <th className="px-6 py-3.5">
                            {lang === 'ml' ? 'വഴിപാട്' : 'Offering'}
                          </th>
                          <th className="px-6 py-3.5 text-right">
                            {lang === 'ml' ? 'നിരക്ക്' : 'Rate'}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-sandstone/60">
                        {selectedCategory.items.map((item) => (
                          <tr key={item.id} className="hover:bg-ivory/60">
                            <td className="px-6 py-4 font-medium text-charcoal">
                              {t(item.name)}
                            </td>
                            <td className="px-6 py-4 text-right font-bold text-maroon">
                              {item.rate || t(vazhipaduData.ratePlaceholder)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="px-6 py-12 text-center">
                    <p className="font-display text-lg sm:text-xl font-bold text-maroon">
                      {t(vazhipaduData.ratePlaceholder)}
                    </p>
                    <p className="mt-2 text-sm text-charcoal-muted max-w-xl mx-auto leading-[1.8]">
                      {t(vazhipaduData.emptyCategoryNote)}
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
