import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ChevronDown, Flame, Gift, Landmark } from 'lucide-react';
import { announcements, reconstructionData, siteInfo } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import OrnamentDivider from '../components/OrnamentDivider';

const embers = [
  { left: '12%', top: '76%', size: 4, delay: '0s', duration: '9s' },
  { left: '24%', top: '62%', size: 3, delay: '2.1s', duration: '11s' },
  { left: '38%', top: '82%', size: 5, delay: '1.2s', duration: '10s' },
  { left: '66%', top: '72%', size: 4, delay: '3.4s', duration: '12s' },
  { left: '79%', top: '65%', size: 3, delay: '0.8s', duration: '8.5s' },
  { left: '88%', top: '79%', size: 5, delay: '2.7s', duration: '10.5s' },
];

export default function HeroSection() {
  const { lang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const activeAnnouncement = announcements.find((a) => a.active);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[calc(100svh-104px)] sm:min-h-[calc(100svh-114px)] lg:min-h-[calc(100svh-156px)] flex flex-col justify-center overflow-hidden bg-maroon-dark py-12 sm:py-16 lg:py-16"
    >
      {/* Full-screen Temple Photograph with Cinematic Parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src={siteInfo.heroImage}
          alt={t(siteInfo.templeName)}
          className="h-full w-full object-cover object-center hero-ken-burns"
        />
      </motion.div>

      {/* Rich Maroon & Antique-Gold Cinematic Colour Grading */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(56, 7, 17, 0.72) 0%, rgba(82, 13, 27, 0.56) 44%, rgba(56, 7, 17, 0.86) 84%, rgba(56, 7, 17, 0.96) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 54% at 50% 38%, rgba(200, 164, 93, 0.24) 0%, rgba(114, 27, 43, 0.12) 48%, transparent 78%)',
        }}
        aria-hidden="true"
      />

      {/* Temple-Inspired Ornamental Corner Frame */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-8 border border-gold/25 rounded-sm"
        aria-hidden="true"
      >
        <span className="absolute -left-px -top-px h-7 w-7 border-l-2 border-t-2 border-gold/80" />
        <span className="absolute -right-px -top-px h-7 w-7 border-r-2 border-t-2 border-gold/80" />
        <span className="absolute -left-px -bottom-px h-7 w-7 border-l-2 border-b-2 border-gold/80" />
        <span className="absolute -right-px -bottom-px h-7 w-7 border-r-2 border-b-2 border-gold/80" />
      </div>

      {/* Subtle Floating Oil-Lamp Golden Embers */}
      {!prefersReducedMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {embers.map((ember, index) => (
            <span
              key={index}
              className="absolute rounded-full bg-gold-light/70 blur-[0.5px] animate-ember-float"
              style={{
                left: ember.left,
                top: ember.top,
                width: `${ember.size}px`,
                height: `${ember.size}px`,
                animationDelay: ember.delay,
                animationDuration: ember.duration,
              }}
            />
          ))}
        </div>
      )}

      {/* Layered Hero Composition */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="site-container relative z-10 flex flex-col items-center text-center"
      >
        {/* Official Announcement Ribbon */}
        {activeAnnouncement && (
          <motion.button
            type="button"
            onClick={() => scrollTo(activeAnnouncement.targetSection)}
            initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-gold/40 bg-maroon-dark/65 px-4 py-1.5 text-xs sm:text-[0.82rem] font-medium text-gold-light backdrop-blur-md transition-colors hover:border-gold hover:bg-maroon/80"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-gold-light animate-pulse" />
            <span className="truncate">{t(activeAnnouncement.label)}</span>
          </motion.button>
        )}

        {/* Sacred Circular Emblem — Lord Shiva (LEFT) & Goddess Bhagavathi (RIGHT) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-6 sm:mb-7 flex items-center justify-center"
        >
          <div
            className="pointer-events-none absolute h-36 w-36 sm:h-44 sm:w-44 rounded-full bg-gold/25 blur-2xl"
            aria-hidden="true"
          />
          <div className="relative h-24 w-24 sm:h-32 sm:w-32 rounded-full p-[3px] bg-gradient-to-b from-gold-light via-gold to-gold-dark shadow-goldGlow">
            <img
              src={siteInfo.emblemImage}
              alt={
                lang === 'ml'
                  ? 'ശ്രീ ശിവനും ഭഗവതിയും — ക്ഷേത്ര ചിഹ്നം'
                  : 'Lord Shiva and Goddess Bhagavathi Emblem'
              }
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </motion.div>

        {/* Main Malayalam Heading */}
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl sm:text-5xl lg:text-[3.85rem] font-black text-ivory leading-[1.35] max-w-5xl drop-shadow-[0_4px_24px_rgba(34,5,11,0.75)]"
        >
          {siteInfo.templeName.ml}
        </motion.h1>

        {/* English Editorial Subtitle */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 font-serif text-sm sm:text-xl lg:text-2xl font-semibold tracking-[0.2em] text-gold-light uppercase"
        >
          {siteInfo.templeNameUpperEn}
        </motion.p>

        <OrnamentDivider light className="my-5 sm:my-6" />

        {/* Supporting Line */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="font-manjari text-base sm:text-xl lg:text-[1.35rem] text-ivory/95 max-w-2xl leading-[1.85]"
        >
          {t(siteInfo.heroSupportLine)}
        </motion.p>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-2 text-xs sm:text-sm text-gold-pale/85"
        >
          {t(siteInfo.fullAddress)}
        </motion.p>

        {/* Primary CTAs including Major Shiva Temple Reconstruction Button */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto"
        >
          <Link
            to={reconstructionData.routePath}
            className="btn-gold w-full sm:w-auto ring-2 ring-gold-light/60 ring-offset-2 ring-offset-maroon-dark/80"
          >
            <Gift className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(reconstructionData.heroCta)}</span>
          </Link>

          <button
            type="button"
            onClick={() => scrollTo('festival')}
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-gold/65 bg-burgundy/85 backdrop-blur-md px-7 py-3.5 text-sm sm:text-[0.95rem] font-bold text-gold-light shadow-sanctum transition-all duration-300 hover:bg-burgundy hover:border-gold-light hover:-translate-y-0.5 leading-[1.6] w-full sm:w-auto"
          >
            <Flame className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
            <span>
              {lang === 'ml'
                ? 'താലപ്പൊലി മഹോത്സവം 2027'
                : 'Thalappoli Mahotsavam 2027'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => scrollTo('legend')}
            className="btn-ghost-gold w-full sm:w-auto"
          >
            <Landmark className="h-4 w-4 text-gold-light shrink-0" aria-hidden="true" />
            <span>
              {lang === 'ml' ? 'ക്ഷേത്ര ഐതിഹ്യം അറിയാം' : 'Read Temple Legend'}
            </span>
          </button>
        </motion.div>
      </motion.div>

      {/* Elegant Scroll Indicator */}
      <div className="relative z-10 mt-10 sm:mt-14 flex justify-center">
        <button
          type="button"
          onClick={() => scrollTo('about')}
          aria-label={lang === 'ml' ? 'താഴേക്ക് സ്ക്രോൾ ചെയ്യുക' : 'Scroll down'}
          className="group flex flex-col items-center gap-1.5 text-gold-light/80 transition-colors hover:text-gold-light"
        >
          <span className="text-[11px] font-medium tracking-wider">
            {lang === 'ml' ? 'താഴേക്ക്' : 'Discover'}
          </span>
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-gold/50 p-1">
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 12, 0] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2 w-1 rounded-full bg-gold-light"
            />
          </span>
          <ChevronDown className="h-4 w-4 opacity-70" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
