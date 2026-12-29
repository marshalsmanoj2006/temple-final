import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Gift,
  Landmark,
  MapPin,
  ShieldCheck,
  Sparkles,
  Ticket,
} from 'lucide-react';
import { reconstructionData, siteInfo } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import PageTransition from '../components/PageTransition';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';
import DonationsSection from '../sections/DonationsSection';

export default function ReconstructionPage() {
  const { lang, t } = useLanguage();
  const { scheme, luckyDraw } = reconstructionData;

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <PageTransition>
      {/* 1. SACRED RECONSTRUCTION HERO BANNER */}
      <section className="relative overflow-hidden bg-temple-maroon text-ivory pt-28 pb-16 sm:pt-36 lg:pt-44 sm:pb-24">
        <div
          className="temple-lattice pointer-events-none absolute inset-0 opacity-45"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-96 w-[48rem] rounded-full bg-gold/14 blur-3xl"
          aria-hidden="true"
        />

        <div className="site-container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-maroon-dark/60 px-4 py-1.5 text-xs sm:text-sm font-semibold text-gold-light transition-colors hover:border-gold hover:bg-gold/15 mb-7"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'ml' ? 'ഹോം പേജിലേക്ക് മടങ്ങുക' : 'Back to Home'}</span>
            </Link>

            <div className="mx-auto mb-6 h-20 w-20 sm:h-24 sm:w-24 rounded-full p-[3px] bg-gradient-to-b from-gold-light via-gold to-gold-dark shadow-goldGlow">
              <img
                src={siteInfo.emblemImage}
                alt={t(siteInfo.templeName)}
                className="h-full w-full rounded-full object-cover"
              />
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/15 px-4 py-1 text-xs sm:text-sm font-bold text-gold-light">
              <Landmark className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{t(reconstructionData.badge)}</span>
            </span>

            <h1 className="mt-5 font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-black text-ivory leading-[1.35]">
              {t(reconstructionData.title)}
            </h1>

            <p className="mt-3 font-anek text-lg sm:text-2xl font-bold text-gold-light">
              {t(reconstructionData.subtitle)}
            </p>

            <OrnamentDivider light className="my-6" />

            <p className="text-base sm:text-lg text-ivory/90 leading-[1.9] max-w-3xl mx-auto">
              {t(reconstructionData.introText)}
            </p>

            {/* Quick Section Jump Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('prize-scheme')}
                className="btn-gold"
              >
                <Gift className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t(scheme.heading)}</span>
              </button>
              <button
                type="button"
                onClick={() => scrollTo('lucky-draw')}
                className="btn-ghost-gold"
              >
                <Ticket className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <span>
                  {lang === 'ml'
                    ? 'ഐഫോൺ & കെറ്റിൽ നറുക്കെടുപ്പ്'
                    : 'iPhone & Kettle Lucky Draw'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => scrollTo('donations')}
                className="btn-ghost-gold"
              >
                <Landmark className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <span>{lang === 'ml' ? 'സംഭാവന വിവരങ്ങൾ' : 'Direct Donations'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3-MONTH LUCKY PRIZE SCHEME (ഭാഗ്യ സമ്മാന പദ്ധതി) */}
      <section
        id="prize-scheme"
        className="relative bg-ivory py-20 sm:py-28 scroll-mt-28"
      >
        <div className="site-container">
          <RevealSection className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <h2 className="font-display text-3xl sm:text-5xl font-black text-maroon leading-[1.35]">
              {t(scheme.heading)}
            </h2>
            <OrnamentDivider className="my-5" />

            {/* 4 Key Scheme Highlights Strip */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-2">
              {scheme.summaryPills.map((pill, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center rounded-full border border-gold/55 bg-ivory-pure px-4 py-2 text-xs sm:text-sm font-bold text-maroon shadow-softCard"
                >
                  {t(pill)}
                </span>
              ))}
            </div>
          </RevealSection>

          {/* 3 Monthly Grand Prize Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
            {scheme.monthlyPrizes.map((prize, idx) => (
              <RevealSection key={prize.id} delay={idx * 0.08}>
                <article className="group h-full flex flex-col overflow-hidden rounded-3xl border border-sandstone bg-ivory-pure shadow-editorial transition-all duration-300 hover:-translate-y-1 hover:border-gold">
                  <div className="relative overflow-hidden aspect-[16/10] bg-maroon-dark">
                    <img
                      src={prize.image}
                      alt={t(prize.title)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-gold bg-maroon-dark/90 px-3.5 py-1 text-xs font-extrabold text-gold-light shadow-sanctum">
                      <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>{t(prize.monthBadge)}</span>
                    </span>
                  </div>

                  <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <h3 className="font-anek text-xl sm:text-2xl font-extrabold text-maroon leading-[1.4]">
                        {t(prize.title)}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-charcoal-soft leading-[1.85]">
                        {t(prize.description)}
                      </p>
                    </div>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>

          {/* Guaranteed Home Appliances Return Card (₹6,800 worth, 5-Year Warranty) */}
          <RevealSection delay={0.1} className="mt-8 sm:mt-10">
            <div className="overflow-hidden rounded-3xl border-2 border-gold/70 bg-temple-maroon text-ivory shadow-sanctum">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5 relative min-h-[240px] bg-maroon-dark">
                  <img
                    src={scheme.guaranteedGift.image}
                    alt={t(scheme.guaranteedGift.title)}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center space-y-4">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/60 bg-gold/20 px-4 py-1 text-xs sm:text-sm font-bold text-gold-light">
                    <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                    <span>{t(scheme.guaranteedGift.badge)}</span>
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-ivory leading-[1.4]">
                    {t(scheme.guaranteedGift.title)}
                  </h3>
                  <p className="text-sm sm:text-base text-ivory/90 leading-[1.9]">
                    {t(scheme.guaranteedGift.description)}
                  </p>
                </div>
              </div>
            </div>
          </RevealSection>

          {/* All 10 Official Rules Ledger */}
          <RevealSection delay={0.12} className="mt-14 sm:mt-16 max-w-4xl mx-auto">
            <div className="rounded-3xl border border-sandstone bg-ivory-pure p-6 sm:p-10 shadow-editorial">
              <div className="flex items-center gap-3 border-b border-sandstone/80 pb-5 mb-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-maroon text-gold-light">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-anek text-xl sm:text-2xl font-extrabold text-maroon leading-[1.4]">
                    {t(scheme.rulesHeading)}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-muted">
                    {lang === 'ml'
                      ? 'ഓർക്കാട്ടേരി ശിവക്ഷേത്ര പുന:ർനിർമ്മാണം — സാമ്പത്തിക സമാഹരണ പദ്ധതി'
                      : 'Orkkatteri Shiva Temple Reconstruction — Official Scheme Guidelines'}
                  </p>
                </div>
              </div>

              <ol className="divide-y divide-sandstone/60">
                {scheme.rules.map((rule, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-4 py-4 first:pt-1 last:pb-1"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-ivory-warm font-latin text-xs sm:text-sm font-extrabold text-maroon mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-sm sm:text-[1.03rem] text-charcoal leading-[1.88]">
                      {t(rule)}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 3. SPECIAL NOTICE COUPON LUCKY DRAW (iPhone + 50 Electric Kettles) */}
      <section
        id="lucky-draw"
        className="relative overflow-hidden bg-temple-forest text-ivory py-20 sm:py-28 scroll-mt-28"
      >
        <div
          className="temple-lattice pointer-events-none absolute inset-0 opacity-30"
          aria-hidden="true"
        />

        <div className="site-container relative z-10">
          <RevealSection className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-gold/20 px-4 py-1.5 text-xs sm:text-sm font-bold text-gold-light">
              <Ticket className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>{t(luckyDraw.badge)}</span>
            </span>

            <h2 className="mt-5 font-display text-3xl sm:text-5xl font-black text-gold-light leading-[1.35]">
              {t(luckyDraw.headline)}
            </h2>

            <p className="mt-3 text-base sm:text-lg text-ivory/90 leading-[1.85]">
              {t(luckyDraw.subheadline)}
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: Visual Prize Plate + Prize Highlights */}
            <RevealSection className="lg:col-span-6 flex flex-col gap-5">
              <div className="overflow-hidden rounded-3xl border-2 border-gold/60 bg-maroon-dark shadow-sanctum">
                <img
                  src={luckyDraw.image}
                  alt={t(luckyDraw.headline)}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                {luckyDraw.prizes.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-2xl border border-gold/45 bg-forest-dark/75 p-5 backdrop-blur-md flex flex-col justify-center"
                  >
                    <span className="inline-flex w-fit rounded-full border border-gold/50 bg-gold/15 px-3 py-0.5 text-xs font-extrabold text-gold-light">
                      {t(p.count)}
                    </span>
                    <h3 className="mt-3 font-anek text-lg sm:text-xl font-extrabold text-ivory leading-[1.45]">
                      {t(p.title)}
                    </h3>
                  </div>
                ))}
              </div>
            </RevealSection>

            {/* Right: 4-Step Participation Guide + Draw Venue & Date */}
            <RevealSection delay={0.1} className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="rounded-3xl border border-gold/40 bg-forest-dark/75 p-6 sm:p-8 backdrop-blur-md shadow-sanctum flex-1">
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-gold-light mb-6">
                  {t(luckyDraw.stepsHeading)}
                </h3>

                <ol className="space-y-4">
                  {luckyDraw.steps.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-4 rounded-2xl border border-gold/25 bg-black/20 p-4"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-maroon-dark font-latin text-sm font-extrabold">
                        {idx + 1}
                      </span>
                      <p className="text-sm sm:text-base text-ivory/92 leading-[1.82]">
                        {t(step)}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Official Draw Date & Kacheri Maidanam Banner */}
              <div className="rounded-3xl border-2 border-gold bg-gradient-to-r from-maroon via-burgundy to-maroon p-6 sm:p-7 shadow-goldGlow">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1 text-xs sm:text-sm font-extrabold text-maroon-dark">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t(luckyDraw.drawSchedule.dateLabel)}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-maroon-dark/65 px-3.5 py-1 text-xs sm:text-sm font-bold text-gold-light">
                    <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>{t(luckyDraw.drawSchedule.venueLabel)}</span>
                  </span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-ivory leading-[1.85]">
                  {t(luckyDraw.drawSchedule.fullAnnouncement)}
                </p>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 4. FUTURE-READY DIRECT DONATIONS FOR RECONSTRUCTION */}
      <DonationsSection />
    </PageTransition>
  );
}
