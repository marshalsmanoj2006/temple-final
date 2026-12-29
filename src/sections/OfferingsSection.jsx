import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Landmark, Moon, Search, Sparkles, Sun } from 'lucide-react';
import { poojaData, vazhipaduData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';

export default function OfferingsSection() {
  const { lang, t } = useLanguage();
  const [selectedCatId, setSelectedCatId] = useState(
    vazhipaduData.categories[0].id
  );
  const [query, setQuery] = useState('');

  const selectedCategory =
    vazhipaduData.categories.find((c) => c.id === selectedCatId) ||
    vazhipaduData.categories[0];

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return selectedCategory.items;
    return selectedCategory.items.filter((item) => {
      const ml = (item.name?.ml || '').toLowerCase();
      const en = (item.name?.en || '').toLowerCase();
      const rate = (item.rate || '').toLowerCase();
      return ml.includes(trimmed) || en.includes(trimmed) || rate.includes(trimmed);
    });
  }, [selectedCategory.items, query]);

  return (
    <section
      id="offerings"
      className="relative bg-ivory py-20 sm:py-28 scroll-mt-28"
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

        {/* PART 2: VAZHIPADU / OFFERINGS (OFFICIAL RATE LEDGER) */}
        <RevealSection>
          <div className="text-center max-w-3xl mx-auto mb-8">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-maroon leading-[1.38]">
              {t(vazhipaduData.heading)}
            </h2>

            {/* Connected Twin-Shrines Heritage Note (200m apart) */}
            {vazhipaduData.twinShrineNote && (
              <div className="mt-5 inline-flex items-start gap-3 rounded-2xl border border-gold/45 bg-ivory-warm/85 px-5 py-3.5 text-left shadow-softCard">
                <Landmark
                  className="h-5 w-5 text-maroon shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm text-charcoal-soft leading-[1.82]">
                  {t(vazhipaduData.twinShrineNote)}
                </p>
              </div>
            )}
          </div>

          {/* Interactive 2 Category Selector (Shiva & Bhagavathi Shrines) */}
          <div
            role="tablist"
            aria-label={t(vazhipaduData.heading)}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl mx-auto"
          >
            {vazhipaduData.categories.map((cat) => {
              const active = cat.id === selectedCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCatId(cat.id);
                    setQuery('');
                  }}
                  className={`flex items-center justify-center gap-2.5 rounded-2xl border px-5 py-4 text-center font-anek text-base sm:text-[1.02rem] font-bold transition-all duration-200 ${
                    active
                      ? 'border-gold bg-maroon text-gold-light shadow-sanctum'
                      : 'border-sandstone bg-ivory-pure text-charcoal hover:border-gold hover:bg-ivory-warm'
                  }`}
                >
                  <span>{t(cat.title)}</span>
                  {cat.items.length > 0 && (
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums ${
                        active
                          ? 'bg-gold/25 text-gold-light'
                          : 'bg-maroon/10 text-maroon'
                      }`}
                    >
                      {cat.items.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Offerings Rate Ledger */}
          <div className="mt-7 max-w-5xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden rounded-3xl border border-sandstone bg-ivory-pure shadow-editorial"
              >
                {/* Ledger Header & Search Filter */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sandstone bg-ivory-warm/80 px-6 py-4">
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="h-4 w-4 text-gold-dark shrink-0" aria-hidden="true" />
                    <h3 className="font-anek text-lg sm:text-xl font-bold text-maroon">
                      {t(selectedCategory.title)}
                    </h3>
                  </div>

                  {selectedCategory.items.length > 0 ? (
                    <div className="relative w-full sm:w-64">
                      <Search
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal-muted"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={
                          lang === 'ml' ? 'വഴിപാട് തിരയുക...' : 'Search offerings...'
                        }
                        aria-label={
                          lang === 'ml' ? 'വഴിപാട് തിരയുക' : 'Search offerings'
                        }
                        className="w-full rounded-full border border-sandstone bg-ivory-pure pl-10 pr-4 py-2 text-xs sm:text-sm text-charcoal placeholder:text-charcoal-muted focus:border-gold focus:outline-none"
                      />
                    </div>
                  ) : (
                    <span className="rounded-full border border-gold/45 bg-ivory-pure px-3.5 py-1 text-xs font-semibold text-gold-dark">
                      {t(vazhipaduData.pendingCategoryRate)}
                    </span>
                  )}
                </div>

                {selectedCategory.items.length > 0 ? (
                  filteredItems.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 divide-y divide-sandstone/55 md:divide-y-0">
                      {filteredItems.map((item, idx) => (
                        <div
                          key={item.id}
                          className={`flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-ivory/75 border-b border-sandstone/55 ${
                            idx % 2 === 0 ? 'md:border-r md:border-sandstone/55' : ''
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="font-semibold text-[0.95rem] sm:text-base text-charcoal leading-[1.55]">
                              {t(item.name)}
                            </p>
                            {item.note && (
                              <span className="mt-0.5 inline-block rounded-md bg-gold/15 px-2 py-0.5 text-[11px] font-medium text-gold-dark">
                                {t(item.note)}
                              </span>
                            )}
                          </div>
                          <span className="shrink-0 rounded-full border border-gold/40 bg-ivory-warm px-3.5 py-1 font-latin text-sm sm:text-[0.95rem] font-extrabold text-maroon tabular-nums">
                            {item.rate}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="px-6 py-10 text-center text-sm text-charcoal-muted">
                      {lang === 'ml'
                        ? `"${query}" എന്ന പേരിൽ വഴിപാടുകൾ കണ്ടെത്തിയില്ല.`
                        : `No offerings found matching "${query}".`}
                    </div>
                  )
                ) : (
                  <div className="px-6 py-12 text-center">
                    <p className="font-display text-lg sm:text-xl font-bold text-maroon">
                      {t(vazhipaduData.pendingCategoryRate)}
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
