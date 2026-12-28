import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

function computeRemaining(targetIso) {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, finished: diff === 0 };
}

function CountdownUnit({ value, label, compact = false }) {
  const formatted = String(value).padStart(2, '0');
  return (
    <div
      className={`relative overflow-hidden flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl text-white shadow-soft ${
        compact ? 'px-2 sm:px-3 py-2.5' : 'min-w-[76px] sm:min-w-[108px] px-3 py-4 sm:py-5'
      }`}
    >
      {/* Subtle top champagne rim */}
      <span
        className="absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-champagne-light/70 to-transparent"
        aria-hidden="true"
      />
      <div className="relative h-8 sm:h-11 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: 14, opacity: 0, filter: 'blur(2px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: -14, opacity: 0, filter: 'blur(2px)' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={`font-display font-extrabold tabular-nums text-champagne-light leading-none ${
              compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-4xl'
            }`}
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span
        className={`mt-1.5 font-semibold text-white/80 leading-[1.4] ${
          compact ? 'text-[10px] sm:text-xs' : 'text-xs sm:text-sm'
        }`}
      >
        {label}
      </span>
    </div>
  );
}

export default function CountdownTimer({ targetDate, compact = false }) {
  const { t } = useLanguage();
  const [remaining, setRemaining] = useState(() => computeRemaining(targetDate));

  useEffect(() => {
    setRemaining(computeRemaining(targetDate));
    const id = window.setInterval(() => {
      setRemaining(computeRemaining(targetDate));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetDate]);

  if (remaining.finished) {
    return (
      <div className="inline-flex items-center rounded-full border border-champagne/60 bg-crimson/80 backdrop-blur-md px-5 py-3 text-sm sm:text-base font-bold text-champagne-light">
        {t({
          ml: 'താലപ്പൊലി മഹോത്സവം സമാരംഭിച്ചിരിക്കുന്നു!',
          en: 'Thalappoli Mahotsavam has begun!',
        })}
      </div>
    );
  }

  return (
    <div
      className={
        compact
          ? 'grid grid-cols-4 gap-2 sm:gap-2.5 max-w-[400px]'
          : 'flex flex-wrap items-center justify-center gap-3 sm:gap-4'
      }
      role="timer"
      aria-live="off"
    >
      <CountdownUnit
        value={remaining.days}
        label={t({ ml: 'ദിവസങ്ങൾ', en: 'Days' })}
        compact={compact}
      />
      <CountdownUnit
        value={remaining.hours}
        label={t({ ml: 'മണിക്കൂറുകൾ', en: 'Hours' })}
        compact={compact}
      />
      <CountdownUnit
        value={remaining.minutes}
        label={t({ ml: 'മിനിറ്റുകൾ', en: 'Minutes' })}
        compact={compact}
      />
      <CountdownUnit
        value={remaining.seconds}
        label={t({ ml: 'സെക്കൻഡുകൾ', en: 'Seconds' })}
        compact={compact}
      />
    </div>
  );
}
