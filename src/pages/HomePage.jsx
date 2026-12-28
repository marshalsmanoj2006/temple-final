import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Flame,
  BookOpen,
  Clock,
  Images,
  MapPin,
  Calendar,
  ArrowUpRight,
  ArrowRight,
  Sun,
  Moon,
  ChevronDown,
} from 'lucide-react';
import { festivalData, homeData, siteInfo } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import PageTransition from '../components/PageTransition';
import RevealSection from '../components/RevealSection';
import SectionHeading from '../components/SectionHeading';
import CountdownTimer from '../components/CountdownTimer';
import OrnamentDivider from '../components/OrnamentDivider';

const iconMap = {
  Flame,
  BookOpen,
  Clock,
  Images,
  MapPin,
};

export default function HomePage() {
  const { t } = useLanguage();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <PageTransition>
      {/* 1. Modern Parallax Sanctuary Hero */}
      <section
        ref={heroRef}
        className="relative min-h-[82vh] sm:min-h-[86vh] flex items-center overflow-hidden bg-obsidian"
      >
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={siteInfo.heroImage}
            alt={t(siteInfo.templeName)}
            className="h-full w-full object-cover object-center hero-ken-burns"
          />
        </motion.div>

        {/* Contemporary obsidian + subtle crimson gradient scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/65 to-obsidian/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-crimson/30 via-transparent to-obsidian/60"
          aria-hidden="true"
        />

        {/* Soft ambient glow orb */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 h-80 w-80 sm:h-[28rem] sm:w-[28rem] rounded-full bg-champagne/10 blur-3xl animate-slow-pulse"
          aria-hidden="true"
        />

        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="temple-container relative z-10 py-16 sm:py-24"
        >
          <div className="max-w-4xl mx-auto text-center">
            {/* Location Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-xl px-4 py-1.5 text-xs sm:text-sm font-semibold text-champagne-light mb-7 shadow-soft"
            >
              <span className="h-2 w-2 rounded-full bg-champagne animate-pulse" aria-hidden="true" />
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>{t(siteInfo.locationBadge)}</span>
            </motion.div>

            {/* Bold Classic Serif Malayalam Title */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl sm:text-5xl lg:text-[3.75rem] font-black text-white leading-[1.32] drop-shadow-sm"
            >
              {t(siteInfo.templeName)}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, scaleX: 0.5 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.18 }}
            >
              <OrnamentDivider light className="my-6" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-xl text-white/90 font-normal leading-[1.85] max-w-2xl mx-auto"
            >
              {t(siteInfo.heroTagline)}
            </motion.p>

            {/* Modern Action Pill Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3.5"
            >
              {homeData.quickButtons.map((btn) => (
                <Link
                  key={btn.path}
                  to={btn.path}
                  className={btn.variant === 'primary' ? 'btn-champagne' : 'btn-glass'}
                >
                  <span>{t(btn.label)}</span>
                  {btn.variant === 'primary' && <ArrowRight className="h-4 w-4 shrink-0" />}
                </Link>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Subtle Animated Scroll Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1 text-white/60"
          aria-hidden="true"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur-md"
          >
            <ChevronDown className="h-4 w-4" />
          </motion.div>
        </motion.div>
      </section>

      {/* 2. Modern Bento Strip: Festival Feature + Darshan Timing */}
      <section className="py-16 sm:py-24 bg-porcelain">
        <div className="temple-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Dark Obsidian Festival Bento Card */}
            <RevealSection className="lg:col-span-8">
              <div className="relative overflow-hidden rounded-[2rem] ambient-obsidian text-white shadow-elevated border border-white/10 h-full group">
                <img
                  src={festivalData.bannerImage}
                  alt={t(festivalData.title)}
                  className="absolute inset-0 h-full w-full object-cover opacity-30 transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-obsidian via-obsidian/85 to-crimson/35"
                  aria-hidden="true"
                />

                <div className="relative z-10 p-7 sm:p-10 flex flex-col h-full justify-between gap-8">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-champagne/15 backdrop-blur-md px-3.5 py-1 text-xs font-bold text-champagne-light">
                      <Calendar className="h-3.5 w-3.5" />
                      {t({ ml: 'വരാനിരിക്കുന്ന മഹോത്സവം', en: 'Upcoming Mahotsavam' })}
                    </span>
                    <h2 className="mt-4 font-display text-2xl sm:text-4xl font-extrabold text-white leading-[1.36]">
                      {t(festivalData.title)}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-white/80 leading-[1.85] max-w-2xl">
                      {t(festivalData.subtitle)}
                    </p>
                  </div>

                  <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-champagne-light mb-1">
                        {t(festivalData.displayDateLabel)}
                      </p>
                      <p className="text-xs text-white/75 font-medium mb-4">
                        {t(festivalData.chanthaDateLabel)}
                      </p>
                      <CountdownTimer targetDate={festivalData.targetDate} compact />
                    </div>
                    <Link
                      to="/thalappoli-2027"
                      className="btn-champagne shrink-0 self-start xl:self-auto"
                    >
                      <span>{t({ ml: 'ഉത്സവ വിവരങ്ങൾ', en: 'Explore Festival' })}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </RevealSection>

            {/* Clean Light Darshan Bento Card */}
            <RevealSection delay={0.08} className="lg:col-span-4">
              <div className="modern-card h-full p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-crimson/10 text-crimson">
                      <Clock className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-stone px-3 py-1 text-[11px] font-bold text-ink-secondary">
                      {t({ ml: 'നിത്യദർശനം', en: 'Daily' })}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-extrabold text-obsidian leading-[1.4]">
                    {t(homeData.darshanPreview.heading)}
                  </h2>

                  <div className="mt-6 space-y-3">
                    <div className="rounded-2xl bg-stone/80 border border-hairline/80 p-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 text-sm font-bold text-obsidian">
                        <Sun className="h-4 w-4 text-champagne-dark shrink-0" />
                        <span>{t(homeData.darshanPreview.morningLabel)}</span>
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-ink-secondary text-right">
                        {t(homeData.darshanPreview.morningTime)}
                      </span>
                    </div>

                    <div className="rounded-2xl bg-stone/80 border border-hairline/80 p-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 text-sm font-bold text-obsidian">
                        <Moon className="h-4 w-4 text-crimson shrink-0" />
                        <span>{t(homeData.darshanPreview.eveningLabel)}</span>
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-ink-secondary text-right">
                        {t(homeData.darshanPreview.eveningTime)}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-xs sm:text-sm text-ink-subtle leading-[1.8]">
                    {t(homeData.darshanPreview.note)}
                  </p>
                </div>

                <Link
                  to="/pooja-vazhipadu"
                  className="mt-7 btn-outline-modern w-full"
                >
                  <span>{t({ ml: 'പൂജ & വഴിപാട് കാണുക', en: 'View Pooja & Vazhipadu' })}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Explore Bento Grid */}
      <section className="py-16 sm:py-24 bg-stone/65 border-y border-hairline">
        <div className="temple-container">
          <RevealSection>
            <SectionHeading
              eyebrow={t({ ml: 'ക്ഷേത്ര കവാടം', en: 'Discover' })}
              title={t(homeData.highlightsHeading)}
              subtitle={t(homeData.highlightsSubtitle)}
            />
          </RevealSection>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {homeData.directoryCards.map((card, idx) => {
              const IconComponent = iconMap[card.icon] || Flame;
              const isFeatured = idx === 0;

              return (
                <RevealSection
                  key={card.path}
                  delay={idx * 0.05}
                  className={isFeatured ? 'lg:col-span-2' : ''}
                >
                  <Link
                    to={card.path}
                    className={`group h-full p-7 sm:p-8 rounded-3xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                      isFeatured
                        ? 'bg-gradient-to-br from-crimson to-crimson-deep text-white shadow-crimson hover:shadow-floating'
                        : 'bg-white border border-hairline/90 shadow-soft hover:shadow-elevated hover:border-champagne/70'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <span
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                            isFeatured
                              ? 'bg-white/15 text-champagne-light border border-white/20'
                              : 'bg-stone text-crimson'
                          }`}
                        >
                          <IconComponent className="h-5 w-5" />
                        </span>
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 ${
                            isFeatured
                              ? 'bg-white/10 text-white group-hover:bg-champagne group-hover:text-obsidian'
                              : 'bg-stone/70 text-ink-secondary group-hover:bg-obsidian group-hover:text-white'
                          }`}
                        >
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>

                      <h3
                        className={`font-display text-xl sm:text-2xl font-extrabold leading-[1.4] ${
                          isFeatured ? 'text-white' : 'text-obsidian'
                        }`}
                      >
                        {t(card.title)}
                      </h3>
                      <p
                        className={`mt-3 text-sm sm:text-[0.98rem] leading-[1.85] ${
                          isFeatured ? 'text-white/85' : 'text-ink-secondary'
                        }`}
                      >
                        {t(card.description)}
                      </p>
                    </div>

                    <span
                      className={`mt-6 inline-flex items-center gap-1.5 text-sm font-bold ${
                        isFeatured ? 'text-champagne-light' : 'text-crimson'
                      }`}
                    >
                      <span>{t(card.cta)}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Modern Split Communal Harmony Feature */}
      <section className="py-16 sm:py-24 bg-porcelain">
        <div className="temple-container">
          <RevealSection>
            <div className="overflow-hidden rounded-[2rem] bg-white border border-hairline shadow-elevated grid grid-cols-1 lg:grid-cols-12 items-stretch group">
              <div className="lg:col-span-5 h-64 sm:h-80 lg:h-auto min-h-[300px] overflow-hidden bg-stone">
                <img
                  src="/images/temple-exterior.jpg"
                  alt={t(homeData.harmonyBanner.heading)}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
                <span className="inline-flex w-fit items-center rounded-full bg-crimson/10 border border-crimson/15 px-3.5 py-1 text-xs font-bold text-crimson">
                  {t({ ml: 'പവിത്ര പാരമ്പര്യം', en: 'Living Heritage' })}
                </span>
                <h2 className="mt-4 font-display text-2xl sm:text-4xl font-extrabold text-obsidian leading-[1.38]">
                  {t(homeData.harmonyBanner.heading)}
                </h2>
                <p className="mt-5 text-base sm:text-[1.04rem] text-ink-secondary leading-[1.9]">
                  {t(homeData.harmonyBanner.text)}
                </p>
                <div className="mt-8">
                  <Link to="/legend" className="btn-primary">
                    <span>{t(homeData.harmonyBanner.cta)}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </PageTransition>
  );
}
