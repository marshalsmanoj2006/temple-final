import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function LightboxModal({ items, currentIndex, onClose, onNavigate }) {
  const { lang, t } = useLanguage();
  const touchStartX = useRef(null);

  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < items.length;
  const currentItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onNavigate((currentIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || items.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) > 45) {
      if (delta < 0) {
        onNavigate((currentIndex + 1) % items.length);
      } else {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t(currentItem.title)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="no-print fixed inset-0 z-[100] flex flex-col items-center justify-center bg-charcoal/95 p-4 sm:p-8 backdrop-blur-md"
        >
          {/* Top Bar */}
          <div className="absolute inset-x-4 sm:inset-x-8 top-4 sm:top-6 flex items-center justify-between text-ivory">
            <span className="rounded-full border border-gold/40 bg-maroon-dark/70 px-3.5 py-1 text-xs font-medium text-gold-light tabular-nums">
              {currentIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'ml' ? 'അടയ്ക്കുക' : 'Close viewer'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 bg-maroon-dark/80 text-gold-light hover:bg-gold/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main Image */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-w-5xl w-full flex-col items-center"
          >
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate((currentIndex - 1 + items.length) % items.length)
                  }
                  aria-label={lang === 'ml' ? 'മുൻപത്തെ ചിത്രം' : 'Previous photo'}
                  className="hidden sm:inline-flex absolute -left-2 lg:-left-14 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-gold/45 bg-maroon-dark/80 text-gold-light transition-colors hover:bg-gold hover:text-maroon-dark"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate((currentIndex + 1) % items.length)}
                  aria-label={lang === 'ml' ? 'അടുത്ത ചിത്രം' : 'Next photo'}
                  className="hidden sm:inline-flex absolute -right-2 lg:-right-14 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-gold/45 bg-maroon-dark/80 text-gold-light transition-colors hover:bg-gold hover:text-maroon-dark"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.img
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              src={currentItem.src}
              alt={t(currentItem.title)}
              className="max-h-[72vh] w-auto max-w-full rounded-xl border border-gold/40 object-contain shadow-sanctum"
            />

            <div className="mt-5 max-w-2xl text-center px-2">
              <h3 className="font-display text-lg sm:text-xl font-bold text-gold-light">
                {t(currentItem.title)}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-ivory/80 leading-[1.75]">
                {t(currentItem.caption)}
              </p>
              {items.length > 1 && (
                <div className="mt-4 flex sm:hidden items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate((currentIndex - 1 + items.length) % items.length)
                    }
                    className="rounded-full border border-gold/40 px-4 py-1.5 text-xs text-gold-light"
                  >
                    {lang === 'ml' ? 'മുൻപത്തേത്' : 'Prev'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate((currentIndex + 1) % items.length)}
                    className="rounded-full border border-gold/40 px-4 py-1.5 text-xs text-gold-light"
                  >
                    {lang === 'ml' ? 'അടുത്തത്' : 'Next'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
