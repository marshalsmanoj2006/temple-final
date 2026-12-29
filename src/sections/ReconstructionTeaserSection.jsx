import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Gift, Landmark, Sparkles, Ticket } from 'lucide-react';
import { reconstructionData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';

export default function ReconstructionTeaserSection() {
  const { lang, t } = useLanguage();
  const { scheme, luckyDraw } = reconstructionData;

  return (
    <section
      id="reconstruction-highlight"
      className="relative overflow-hidden bg-ivory-warm py-20 sm:py-24 border-y border-sandstone/80 scroll-mt-28"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="site-container relative z-10">
        <RevealSection>
          <div className="relative overflow-hidden rounded-3xl border-2 border-gold/65 bg-temple-maroon text-ivory shadow-sanctum">
            <div className="temple-lattice pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

            <div className="relative z-10 p-7 sm:p-10 lg:p-14">
              {/* Top Heading & Major Action */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-gold/25 pb-8">
                <div className="max-w-3xl space-y-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold/55 bg-gold/15 px-4 py-1 text-xs sm:text-sm font-bold text-gold-light">
                    <Landmark className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>{t(reconstructionData.badge)}</span>
                  </span>

                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-black text-ivory leading-[1.35]">
                    {t(reconstructionData.title)}
                  </h2>

                  <p className="font-anek text-base sm:text-xl font-bold text-gold-light">
                    {t(reconstructionData.subtitle)}
                  </p>

                  <p className="text-sm sm:text-base text-ivory/85 leading-[1.85] max-w-2xl">
                    {t(reconstructionData.introText)}
                  </p>
                </div>

                <div className="shrink-0">
                  <Link
                    to={reconstructionData.routePath}
                    className="btn-gold w-full sm:w-auto"
                  >
                    <Gift className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {lang === 'ml'
                        ? 'പൂർണ്ണ വിവരങ്ങളും സമ്മാനങ്ങളും കാണുക'
                        : 'View Full Scheme & Prizes'}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* 3 Monthly Prizes Preview Strip */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
                {scheme.monthlyPrizes.map((prize) => (
                  <Link
                    key={prize.id}
                    to={reconstructionData.routePath}
                    className="group overflow-hidden rounded-2xl border border-gold/35 bg-maroon-dark/65 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold"
                  >
                    <div className="relative overflow-hidden aspect-[16/10] bg-maroon-dark">
                      <img
                        src={prize.image}
                        alt={t(prize.title)}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <span className="absolute left-3 top-3 rounded-full border border-gold/60 bg-maroon-dark/85 px-3 py-0.5 text-[11px] font-bold text-gold-light backdrop-blur-sm">
                        {t(prize.monthBadge)}
                      </span>
                    </div>
                    <div className="p-4 sm:p-5">
                      <h3 className="font-anek text-base sm:text-lg font-bold text-gold-light leading-[1.4]">
                        {t(prize.title)}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-ivory/80 leading-[1.7]">
                        {t(prize.description)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Notice Coupon Lucky Draw Banner (iPhone + 50 Electric Kettles) */}
              <div className="mt-7 rounded-2xl border border-gold/50 bg-gradient-to-r from-burgundy/90 via-maroon-dark/90 to-forest-dark/90 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold/60 bg-gold/20 text-gold-light shadow-goldGlow">
                    <Ticket className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-light">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t(luckyDraw.badge)}</span>
                    </span>
                    <h3 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-ivory leading-[1.4]">
                      {t(luckyDraw.headline)} —{' '}
                      <span className="text-gold-light">
                        {lang === 'ml'
                          ? '1 ഐഫോൺ & 50 ഇലക്ട്രിക് കെറ്റിലുകൾ'
                          : '1 iPhone & 50 Electric Kettles'}
                      </span>
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-ivory/85">
                      <Calendar className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
                      <span>
                        {t(luckyDraw.drawSchedule.dateLabel)} •{' '}
                        {t(luckyDraw.drawSchedule.venueLabel)}
                      </span>
                    </p>
                  </div>
                </div>

                <Link
                  to={`${reconstructionData.routePath}#lucky-draw`}
                  className="btn-ghost-gold !py-2.5 !px-5 text-xs sm:text-sm shrink-0"
                >
                  <span>
                    {lang === 'ml' ? 'നറുക്കെടുപ്പ് വിവരങ്ങൾ' : 'Lucky Draw Details'}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              <OrnamentDivider light className="mt-8 mb-0 opacity-75" />
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
