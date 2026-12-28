import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Sun, Moon, Info, HeartHandshake, Copy, Check } from 'lucide-react';
import { donationData, poojaData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import PageTransition from '../components/PageTransition';
import RevealSection from '../components/RevealSection';
import SectionHeading from '../components/SectionHeading';
import OrnamentDivider from '../components/OrnamentDivider';

function PoojaCard({ title, icon: Icon, accent, rows }) {
  const { t } = useLanguage();
  return (
    <div className="modern-card overflow-hidden h-full flex flex-col">
      <div className="flex items-center justify-between gap-3 px-6 sm:px-7 py-5 border-b border-hairline bg-stone/60">
        <div className="flex items-center gap-3">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
              accent === 'morning'
                ? 'bg-champagne/25 text-champagne-dark'
                : 'bg-obsidian text-champagne-light'
            }`}
          >
            <Icon className="h-4 w-4" />
          </span>
          <h3 className="font-display text-xl font-extrabold text-obsidian leading-[1.4]">
            {t(title)}
          </h3>
        </div>
        <span className="text-xs font-bold text-ink-subtle">
          {rows.length} {t({ ml: 'ചടങ്ങുകൾ', en: 'Rituals' })}
        </span>
      </div>

      <ul className="divide-y divide-hairline/75 flex-1">
        {rows.map((row) => (
          <li
            key={row.id}
            className="flex items-center justify-between gap-4 px-6 sm:px-7 py-4 transition-colors hover:bg-stone/45"
          >
            <span className="text-sm sm:text-base font-bold text-obsidian leading-[1.6]">
              {t(row.name)}
            </span>
            <span className="inline-flex items-center rounded-full bg-stone px-3 py-1 text-xs sm:text-[13px] font-semibold text-ink-secondary whitespace-nowrap">
              {t(row.time)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PoojaPage() {
  const { t } = useLanguage();
  const [activeCat, setActiveCat] = useState(poojaData.vazhipaduCategories[0].id);
  const [copied, setCopied] = useState(false);

  const currentCategory =
    poojaData.vazhipaduCategories.find((c) => c.id === activeCat) ||
    poojaData.vazhipaduCategories[0];

  const handleCopyUpi = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(donationData.upiId).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PageTransition>
      {/* Modern Ambient Obsidian Header */}
      <section className="ambient-obsidian text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="temple-container relative z-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm font-bold text-champagne-light mb-5">
            <Clock className="h-4 w-4" />
            <span>{t({ ml: 'നിത്യപൂജകളും വഴിപാടുകളും', en: 'Daily Worship & Offerings' })}</span>
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-black text-white leading-[1.35]">
            {t(poojaData.heading)}
          </h1>
          <OrnamentDivider light className="my-5" />
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-white/85 leading-[1.85]">
            {t(poojaData.subtitle)}
          </p>
        </div>
      </section>

      {/* Pooja Timings */}
      <section className="py-16 sm:py-20 bg-porcelain">
        <div className="temple-container">
          {!poojaData.timingsPublished && (
            <RevealSection className="mb-9">
              <div className="rounded-2xl border border-champagne/50 bg-champagne/10 px-5 py-4 flex items-start gap-3.5">
                <Info className="h-5 w-5 text-crimson shrink-0 mt-1" />
                <div>
                  <p className="text-sm sm:text-base font-extrabold text-obsidian leading-[1.6]">
                    {t(poojaData.placeholderNotice)}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-ink-secondary leading-[1.75]">
                    {t(poojaData.placeholderSubnote)}
                  </p>
                </div>
              </div>
            </RevealSection>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RevealSection>
              <PoojaCard
                title={poojaData.poojaSchedule.morningTitle}
                icon={Sun}
                accent="morning"
                rows={poojaData.poojaSchedule.morning}
              />
            </RevealSection>
            <RevealSection delay={0.07}>
              <PoojaCard
                title={poojaData.poojaSchedule.eveningTitle}
                icon={Moon}
                accent="evening"
                rows={poojaData.poojaSchedule.evening}
              />
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Modern Tabbed Vazhipadu Switcher */}
      <section className="py-16 sm:py-24 bg-stone/65 border-y border-hairline">
        <div className="temple-container max-w-4xl">
          <RevealSection>
            <SectionHeading
              eyebrow={t({ ml: 'വഴിപാട് പട്ടിക', en: 'Offerings' })}
              title={t(poojaData.vazhipaduHeading)}
              subtitle={t(poojaData.vazhipaduNotice)}
            />
          </RevealSection>

          {/* Animated Category Tabs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {poojaData.vazhipaduCategories.map((cat) => {
              const isActive = activeCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCat(cat.id)}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-bold transition-colors leading-[1.5] ${
                    isActive
                      ? 'text-white'
                      : 'bg-white border border-hairline text-ink-secondary hover:text-obsidian'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="vazhipadu-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-obsidian shadow-soft"
                    />
                  )}
                  <span className="relative z-10">{t(cat.title)}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentCategory.id}
                initial={{ opacity: 0, y: 14, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.99 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="modern-card overflow-hidden"
              >
                <div className="bg-obsidian px-6 sm:px-8 py-5 text-white flex items-center justify-between">
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-champagne-light leading-[1.4]">
                    {t(currentCategory.title)}
                  </h3>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                    {currentCategory.items.length} {t({ ml: 'ഇനങ്ങൾ', en: 'Items' })}
                  </span>
                </div>
                <ul className="divide-y divide-hairline">
                  {currentCategory.items.map((item, idx) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05, duration: 0.24 }}
                      className="flex items-center justify-between gap-4 px-6 sm:px-8 py-5 hover:bg-stone/40 transition-colors"
                    >
                      <span className="text-base font-bold text-obsidian leading-[1.6]">
                        {t(item.name)}
                      </span>
                      <span className="rounded-full bg-crimson/10 border border-crimson/15 px-3.5 py-1 text-xs sm:text-sm font-bold text-crimson whitespace-nowrap">
                        {t(item.rate)}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Modern Donations Card */}
      <section className="py-16 sm:py-24 bg-porcelain">
        <div className="temple-container max-w-5xl">
          <RevealSection>
            <div className="overflow-hidden rounded-[2rem] bg-white border border-hairline shadow-elevated">
              <div className="ambient-obsidian px-7 sm:px-10 py-8 text-white flex flex-col sm:flex-row sm:items-center gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-champagne/20 border border-champagne/45 text-champagne-light">
                  <HeartHandshake className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-[1.38]">
                    {t(donationData.heading)}
                  </h2>
                  <p className="mt-1 text-sm sm:text-base text-white/80 leading-[1.75]">
                    {t(donationData.subtitle)}
                  </p>
                </div>
              </div>

              <div className="p-7 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-7 space-y-5">
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-obsidian">
                    {t(donationData.bankHeading)}
                  </h3>
                  <dl className="divide-y divide-hairline rounded-2xl border border-hairline bg-stone/50">
                    {donationData.bankDetails.map((detail, idx) => (
                      <div
                        key={idx}
                        className="px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                      >
                        <dt className="text-xs sm:text-sm font-bold text-ink-subtle">
                          {t(detail.label)}
                        </dt>
                        <dd className="text-sm sm:text-base font-bold text-obsidian sm:text-right leading-[1.6]">
                          {t(detail.value)}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="rounded-2xl border border-champagne/60 bg-champagne/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="block text-xs font-bold text-champagne-dark">
                        {t(donationData.upiLabel)}
                      </span>
                      <span className="text-sm sm:text-base font-extrabold text-obsidian break-words">
                        {donationData.upiId}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyUpi}
                      className="btn-outline-modern py-2 px-4 text-xs sm:text-sm shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-600" />
                          <span>{t({ ml: 'കോപ്പി ചെയ്തു', en: 'Copied' })}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>{t({ ml: 'കോപ്പി', en: 'Copy' })}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="rounded-2xl bg-crimson/10 border border-crimson/15 px-4 py-3 text-xs sm:text-sm font-semibold text-crimson-deep leading-[1.8]">
                    {t(donationData.upiNote)}
                  </p>
                </div>

                <div className="md:col-span-5 flex flex-col items-center">
                  <div className="w-full max-w-[260px] rounded-3xl border border-hairline bg-stone/70 p-4 text-center shadow-soft">
                    <img
                      src={donationData.upiQrImage}
                      alt={t({ ml: 'UPI QR കോഡ് പ്ലേസ്ഹോൾഡർ', en: 'UPI QR Code placeholder' })}
                      className="mx-auto w-full aspect-square object-contain rounded-2xl bg-white"
                    />
                    <p className="mt-3 text-xs font-bold text-ink-secondary leading-[1.6]">
                      {t({
                        ml: 'QR കോഡ്: /public/images/upi-qr.png',
                        en: 'QR file: /public/images/upi-qr.png',
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </PageTransition>
  );
}
