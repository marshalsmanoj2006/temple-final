import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Expand } from 'lucide-react';
import { galleryData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';
import LightboxModal from '../components/LightboxModal';

export default function GallerySection() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return galleryData.items;
    return galleryData.items.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const photoItems = useMemo(
    () => filteredItems.filter((item) => !item.isPlaceholder && item.src),
    [filteredItems]
  );

  const openPhoto = (itemId) => {
    const idx = photoItems.findIndex((p) => p.id === itemId);
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <section
      id="gallery"
      className="relative bg-ivory py-20 sm:py-28 scroll-mt-20"
    >
      <div className="site-container">
        <RevealSection className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-display text-3xl sm:text-5xl font-black text-maroon leading-[1.35]">
            {t(galleryData.heading)}
          </h2>
          <OrnamentDivider className="my-5" />
          <p className="text-base sm:text-lg text-charcoal-soft leading-[1.85]">
            {t(galleryData.subtitle)}
          </p>
        </RevealSection>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={lang === 'ml' ? 'ഗാലറി വിഭാഗങ്ങൾ' : 'Gallery categories'}
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10 sm:mb-12"
        >
          {galleryData.categories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIndex(null);
                }}
                className={`relative rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-200 ${
                  active
                    ? 'bg-maroon text-gold-light shadow-sanctum'
                    : 'border border-sandstone bg-ivory-pure text-charcoal hover:border-gold hover:text-maroon'
                }`}
              >
                {t(cat.label)}
              </button>
            );
          })}
        </div>

        {/* Responsive Editorial Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filteredItems.map((item) => (
            <motion.figure
              key={item.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38 }}
              className="break-inside-avoid overflow-hidden rounded-2xl border border-sandstone bg-ivory-pure shadow-softCard"
            >
              {!item.isPlaceholder && item.src ? (
                <button
                  type="button"
                  onClick={() => openPhoto(item.id)}
                  className="group relative block w-full overflow-hidden text-left focus:outline-none"
                >
                  <div className="relative overflow-hidden bg-maroon-dark">
                    <img
                      src={item.src}
                      alt={t(item.title)}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/80 via-maroon-dark/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end justify-end p-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-maroon-dark/80 px-3 py-1.5 text-xs font-semibold text-gold-light backdrop-blur-md">
                        <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'ml' ? 'വലുതാക്കുക' : 'Expand'}</span>
                      </span>
                    </div>
                  </div>
                  <figcaption className="p-4 sm:p-5">
                    <h3 className="font-display text-base font-bold text-maroon leading-[1.45]">
                      {t(item.title)}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-charcoal-muted leading-[1.75]">
                      {t(item.caption)}
                    </p>
                  </figcaption>
                </button>
              ) : (
                /* Tasteful Designed Placeholder for Unsupplied Documentary Ritual Photography */
                <div className="relative overflow-hidden bg-gradient-to-br from-maroon to-maroon-dark p-7 text-center text-ivory">
                  <div
                    className="pointer-events-none absolute inset-2.5 rounded-xl border border-gold/25"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 py-6 flex flex-col items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/45 bg-gold/15 text-gold-light mb-4">
                      <Camera className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-gold-light leading-[1.45]">
                      {t(item.title)}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-ivory/80 leading-[1.8] max-w-xs">
                      {t(item.caption)}
                    </p>
                  </div>
                </div>
              )}
            </motion.figure>
          ))}
        </div>
      </div>

      <LightboxModal
        items={photoItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </section>
  );
}
