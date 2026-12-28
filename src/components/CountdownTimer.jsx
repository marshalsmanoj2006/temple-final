import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { festivalData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';

function computeStatus(startIso, endIso) {
  const now = Date.now();
  const start = new Date(startIso).getTime();
  const end = new Date(endIso).getTime();

  if (now < start) {
    const diff = start - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { phase: 'upcoming', days, hours, minutes, seconds };
  }

  if (now <= end) {
    return { phase: 'ongoing' };
  }

  return { phase: 'concluded' };
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

export default function CountdownTimer() {
  const { lang } = useLanguage();
  const [state, setState] = useState(() =>
    computeStatus(festivalData.startIso, festivalData.endIso)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setState(computeStatus(festivalData.startIso, festivalData.endIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (state.phase === 'ongoing') {
    return (
      <div className="rounded-2xl border border-gold/55 bg-gold/15 px-6 py-5 text-center backdrop-blur-md">
        <div className="inline-flex items-center gap-2 text-gold-light font-display text-lg sm:text-xl font-bold">
          <Sparkles className="h-5 w-5 text-gold" aria-hidden="true" />
          <span>
            {lang === 'ml'
              ? 'താലപ്പൊലി മഹോത്സവം 2027 ഇപ്പോൾ നടക്കുന്നു'
              : 'Thalappoli Mahotsavam 2027 is Now Underway'}
          </span>
        </div>
        <p className="mt-1.5 text-sm text-ivory/85">
          {festivalData.datesMalayalam} • {festivalData.malayalamCalendarDates}
        </p>
      </div>
    );
  }

  if (state.phase === 'concluded') {
    return (
      <div className="rounded-2xl border border-gold/40 bg-maroon-dark/55 px-6 py-5 text-center backdrop-blur-md">
        <p className="font-display text-lg font-bold text-gold-light">
          {lang === 'ml'
            ? 'താലപ്പൊലി മഹോത്സവം 2027 മംഗളപൂർവ്വം സമാപിച്ചു'
            : 'Thalappoli Mahotsavam 2027 Has Concluded'}
        </p>
        <p className="mt-1 text-sm text-ivory/80">
          {lang === 'ml'
            ? 'പങ്കെടുത്ത എല്ലാ ഭക്തജനങ്ങൾക്കും ഹൃദയം നിറഞ്ഞ നന്ദി.'
            : 'Heartfelt gratitude to all devotees and well-wishers.'}
        </p>
      </div>
    );
  }

  const units = [
    {
      key: 'days',
      value: String(state.days),
      label: lang === 'ml' ? 'ദിവസം' : 'Days',
    },
    {
      key: 'hours',
      value: pad2(state.hours),
      label: lang === 'ml' ? 'മണിക്കൂർ' : 'Hours',
    },
    {
      key: 'minutes',
      value: pad2(state.minutes),
      label: lang === 'ml' ? 'മിനിറ്റ്' : 'Minutes',
    },
    {
      key: 'seconds',
      value: pad2(state.seconds),
      label: lang === 'ml' ? 'സെക്കൻഡ്' : 'Seconds',
    },
  ];

  return (
    <div
      aria-label={
        lang === 'ml'
          ? 'താലപ്പൊലി മഹോത്സവം 2027 കൗണ്ട്ഡൗൺ'
          : 'Countdown to Thalappoli Mahotsavam 2027'
      }
      className="grid grid-cols-4 gap-2.5 sm:gap-4"
    >
      {units.map((unit) => (
        <div
          key={unit.key}
          className="relative overflow-hidden rounded-xl border border-gold/35 bg-maroon-dark/65 px-2 py-3.5 sm:px-4 sm:py-5 text-center backdrop-blur-md shadow-sanctum"
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gold-light/70 to-transparent"
            aria-hidden="true"
          />
          <div className="relative h-9 sm:h-12 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={unit.value}
                initial={{ y: -12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 12, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="font-serif text-2xl sm:text-4xl font-bold text-gold-light tabular-nums tracking-tight"
              >
                {unit.value}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="mt-1.5 block text-[11px] sm:text-xs font-medium text-ivory/80">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
