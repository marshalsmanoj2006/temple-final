import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function LightboxModal({ items, currentIndex, onClose, onNavigate }) {
  const { t } = useLanguage();
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < items.length;
  const item = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onNavigate((currentIndex - 1 + items.length) % items.length);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && item && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian/95 p-4 sm:p-6 backdrop-blur-2xl"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={t(item.title)}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 sm:right-6 sm:top-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all hover:bg-champagne hover:text-obsidian hover:border-champagne"
            aria-label={t({ ml: 'അടയ്ക്കുക', en: 'Close' })}
          >
            <X className="h-5 w-5" />
          </button>

          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((currentIndex - 1 + items.length) % items.length);
              }}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all hover:bg-champagne hover:text-obsidian"
              aria-label={t({ ml: 'മുമ്പത്തെ ചിത്രം', en: 'Previous image' })}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((currentIndex + 1) % items.length);
              }}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all hover:bg-champagne hover:text-obsidian"
              aria-label={t({ ml: 'അടുത്ത ചിത്രം', en: 'Next image' })}
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}

          <motion.figure
            key={item.id}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full flex flex-col items-center"
          >
            <div className="overflow-hidden rounded-3xl border border-champagne/30 bg-obsidian-muted/80 shadow-floating w-full max-h-[72vh] flex items-center justify-center">
              <img
                src={item.src}
                alt={t(item.title)}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <figcaption className="mt-4 text-center max-w-2xl rounded-2xl bg-white/10 border border-white/15 px-6 py-4 backdrop-blur-xl">
              <p className="font-display text-lg sm:text-xl font-bold text-champagne-light leading-[1.45]">
                {t(item.title)}
              </p>
              <p className="mt-1.5 text-sm text-white/85 leading-[1.75]">
                {t(item.caption)}
              </p>
              <p className="mt-2 text-xs font-medium text-white/55">
                {currentIndex + 1} / {items.length}
              </p>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
