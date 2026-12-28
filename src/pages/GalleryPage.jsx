import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Images, ZoomIn, Info } from 'lucide-react';
import { galleryData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import PageTransition from '../components/PageTransition';
import LightboxModal from '../components/LightboxModal';
import OrnamentDivider from '../components/OrnamentDivider';

export default function GalleryPage() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return galleryData.items;
    return galleryData.items.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleCategoryChange = (id) => {
    setActiveCategory(id);
    setLightboxIndex(null);
  };

  return (
    <PageTransition>
      {/* Modern Ambient Obsidian Header */}
      <section className="ambient-obsidian text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="temple-container relative z-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm font-bold text-champagne-light mb-5">
            <Images className="h-4 w-4" />
            <span>{t({ ml: 'ചിത്രശേഖരം', en: 'Visual Archive' })}</span>
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-black text-white leading-[1.35]">
            {t(galleryData.heading)}
          </h1>
          <OrnamentDivider light className="my-5" />
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-white/85 leading-[1.85]">
            {t(galleryData.subtitle)}
          </p>
        </div>
      </section>

      {/* Filter Bar + Modern Photo Grid */}
      <section className="py-14 sm:py-20 bg-porcelain">
        <div className="temple-container">
          <div
            className="mx-auto mb-11 w-fit flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-stone/90 border border-hairline p-1.5"
            role="tablist"
            aria-label={t({ ml: 'ഗ്യാലറി വിഭാഗങ്ങൾ', en: 'Gallery categories' })}
          >
            {galleryData.categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative rounded-full px-5 py-2 text-sm font-bold transition-colors leading-[1.5] ${
                    isActive
                      ? 'text-white'
                      : 'text-ink-secondary hover:text-obsidian'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-obsidian shadow-soft"
                    />
                  )}
                  <span className="relative z-10">{t(cat.label)}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <motion.figure
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="modern-card modern-card-hover overflow-hidden group flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="relative block w-full aspect-[4/3] overflow-hidden bg-stone text-left focus-visible:outline-champagne"
                    aria-label={`${t(item.title)} — ${t({
                      ml: 'വലുതായി കാണുക',
                      en: 'View full size',
                    })}`}
                  >
                    <img
                      src={item.src}
                      alt={t(item.title)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span
                      className="absolute inset-0 flex items-center justify-center bg-obsidian/0 group-hover:bg-obsidian/40 transition-colors duration-300"
                      aria-hidden="true"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-obsidian opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow-elevated">
                        <ZoomIn className="h-5 w-5" />
                      </span>
                    </span>
                  </button>

                  <figcaption className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <h2 className="font-display text-base sm:text-lg font-extrabold text-obsidian leading-[1.45]">
                      {t(item.title)}
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-ink-secondary leading-[1.75]">
                      {t(item.caption)}
                    </p>
                  </figcaption>
                </motion.figure>
              ))}
            </AnimatePresence>
          </motion.div>

          <div className="mt-12 rounded-2xl border border-hairline bg-stone/70 px-5 py-4 flex items-start gap-3 text-xs sm:text-sm text-ink-secondary">
            <Info className="h-5 w-5 text-champagne-dark shrink-0 mt-0.5" />
            <p className="leading-[1.8]">{t(galleryData.replaceHint)}</p>
          </div>
        </div>
      </section>

      <LightboxModal
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </PageTransition>
  );
}
