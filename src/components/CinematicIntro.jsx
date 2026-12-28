import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { siteInfo } from '../data/templeData';

const INTRO_SEEN_KEY = 'orkkatteri-sacred-intro-seen';

export default function CinematicIntro({ forceOpen = false, onClose }) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (forceOpen) {
      setVisible(true);
      return;
    }

    if (prefersReducedMotion) {
      return;
    }

    try {
      const seen = window.sessionStorage.getItem(INTRO_SEEN_KEY);
      if (!seen) {
        setVisible(true);
      }
    } catch {
      setVisible(false);
    }
  }, [forceOpen, prefersReducedMotion]);

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // Ignore storage access restrictions
    }
    setVisible(false);
    if (onClose) onClose();
  };

  useEffect(() => {
    if (!visible) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKeyDown);

    const timer = window.setTimeout(
      () => dismiss(),
      prefersReducedMotion ? 2000 : 3900
    );

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(timer);
    };
  }, [visible, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രം സ്വാഗതം"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
          className="no-print fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#22050B] px-6 text-center text-ivory"
        >
          {/* Warm sanctum lamp illumination backdrop */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, rgba(200, 164, 93, 0.24) 0%, rgba(114, 27, 43, 0.34) 36%, rgba(34, 5, 11, 0.98) 76%)',
            }}
            aria-hidden="true"
          />

          {/* Subtle ornamental double perimeter frame */}
          <div
            className="pointer-events-none absolute inset-4 sm:inset-7 border border-gold/25 rounded-sm"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-6 sm:inset-9 border border-gold/15 rounded-sm"
            aria-hidden="true"
          />

          {/* Skip Intro button */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute right-7 top-7 sm:right-12 sm:top-12 z-20 rounded-full border border-gold/40 bg-maroon-dark/70 px-4 py-2 text-xs sm:text-sm font-medium text-gold-light backdrop-blur-md transition-colors hover:border-gold-light hover:bg-gold/15"
          >
            കടന്നുപോകുക / Skip Intro
          </button>

          {/* Emblem + Sacred Mandala Halo */}
          <div className="relative z-10 flex flex-col items-center max-w-2xl">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.84 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-8 flex items-center justify-center"
            >
              {/* Golden light glow behind emblem */}
              <div
                className="pointer-events-none absolute h-56 w-56 sm:h-72 sm:w-72 rounded-full blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(230, 202, 142, 0.42) 0%, rgba(200, 164, 93, 0.14) 52%, transparent 75%)',
                }}
                aria-hidden="true"
              />

              {/* Concentric temple brass halo rings */}
              <svg
                viewBox="0 0 260 260"
                className="pointer-events-none absolute h-48 w-48 sm:h-60 sm:w-60 text-gold/55 animate-slow-spin"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="130"
                  cy="130"
                  r="122"
                  stroke="currentColor"
                  strokeWidth="0.9"
                  strokeDasharray="3 7"
                />
                <circle cx="130" cy="130" r="112" stroke="currentColor" strokeWidth="0.6" />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <circle
                    key={deg}
                    cx={130 + 117 * Math.cos((deg * Math.PI) / 180)}
                    cy={130 + 117 * Math.sin((deg * Math.PI) / 180)}
                    r="2.4"
                    fill="#E6CA8E"
                  />
                ))}
              </svg>

              {/* Circular Shiva (LEFT) & Bhagavathi (RIGHT) Official Emblem */}
              <div className="relative h-36 w-36 sm:h-44 sm:w-44 rounded-full p-1.5 bg-gradient-to-b from-gold-light via-gold to-gold-dark shadow-goldGlow">
                <img
                  src={siteInfo.emblemImage}
                  alt="ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രം — ശ്രീ ശിവനും ഭഗവതിയും"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
            </motion.div>

            {/* Temple Malayalam Name */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-2xl sm:text-4xl md:text-[2.65rem] font-extrabold text-ivory leading-[1.45] drop-shadow-sm"
            >
              {siteInfo.templeName.ml}
            </motion.h1>

            {/* Fine Antique Gold Rule */}
            <motion.div
              initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="my-5 flex items-center gap-3 w-48 sm:w-64"
              aria-hidden="true"
            >
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold" />
              <span className="h-2 w-2 rotate-45 border border-gold-light bg-gold/60" />
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold" />
            </motion.div>

            {/* English Subtitle */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-sm sm:text-lg tracking-[0.22em] text-gold-light uppercase"
            >
              {siteInfo.templeNameUpperEn}
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.45 }}
              className="mt-3 text-xs sm:text-sm text-ivory/75"
            >
              {siteInfo.fullAddress.ml}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
