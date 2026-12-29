import { useState } from 'react';
import { Calendar, Expand } from 'lucide-react';
import { chomappanKothuData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';
import LightboxModal from '../components/LightboxModal';

export default function ChomappanKothuSection() {
  const { lang, t } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const photos = chomappanKothuData.photos || [];
  const portraitPhotos = photos.filter((p) => p.role === 'portrait');
  const widePhoto = photos.find((p) => p.role === 'wide');

  const openPhotoById = (id) => {
    const idx = photos.findIndex((p) => p.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <section
      id="chomappan-kothu"
      className="relative overflow-hidden bg-charcoal text-ivory py-24 sm:py-32 scroll-mt-28"
    >
      {/* Dramatic Vermilion & Antique Gold Sanctum Aura */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(56% 72% at 18% 50%, rgba(201, 75, 50, 0.24) 0%, rgba(25, 23, 21, 0) 70%), radial-gradient(50% 65% at 86% 40%, rgba(200, 164, 93, 0.16) 0%, rgba(25, 23, 21, 0) 68%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-vermilion/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
        aria-hidden="true"
      />

      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Distinctive Typographic & Ritual Narrative */}
          <RevealSection className="lg:col-span-5 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-vermilion/55 bg-vermilion/15 px-4 py-1.5 text-xs sm:text-sm font-semibold text-gold-light">
                <span className="h-2 w-2 rounded-full bg-vermilion" aria-hidden="true" />
                <span>
                  {lang === 'ml' ? 'സവിശേഷ അനുഷ്ഠാന ചടങ്ങ്' : 'Distinctive Sacred Ritual'}
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/55 bg-gold/15 px-4 py-1.5 text-xs sm:text-sm font-bold text-gold-light">
                <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>{t(chomappanKothuData.dateBadge)}</span>
              </div>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-black text-ivory leading-[1.3]">
              {t(chomappanKothuData.title)}
            </h2>

            <p className="font-display text-xl sm:text-2xl font-bold text-gold-light leading-[1.6] border-l-2 border-vermilion pl-5">
              {t(chomappanKothuData.headline)}
            </p>

            <p className="text-base sm:text-[1.05rem] text-ivory/85 leading-[1.9] max-w-[60ch]">
              {t(chomappanKothuData.description)}
            </p>

            {/* Three Sacred Elements Legend Pills */}
            <div className="grid grid-cols-3 gap-2.5 pt-1">
              {photos.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => openPhotoById(p.id)}
                  className="rounded-xl border border-gold/30 bg-white/[0.04] px-3 py-2.5 text-center transition-colors hover:border-gold hover:bg-gold/15"
                >
                  <span className="block font-display text-sm sm:text-base font-bold text-gold-light">
                    {t(p.title)}
                  </span>
                </button>
              ))}
            </div>

            <OrnamentDivider light className="!justify-start pt-1" />
          </RevealSection>

          {/* Right: Authentic 3-Photo Editorial Triptych (Komaram, Chomappan & Thotti) */}
          <RevealSection delay={0.1} className="lg:col-span-7 space-y-4">
            {/* Top Row: Komaram & Chomappan Portrait Pair */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {portraitPhotos.map((photo) => (
                <figure
                  key={photo.id}
                  className="group relative overflow-hidden rounded-2xl border border-gold/40 bg-maroon-dark shadow-sanctum"
                >
                  <button
                    type="button"
                    onClick={() => openPhotoById(photo.id)}
                    className="relative block w-full text-left focus:outline-none"
                  >
                    <div className="relative overflow-hidden aspect-[4/5]">
                      <img
                        src={photo.src}
                        alt={t(photo.title)}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent"
                        aria-hidden="true"
                      />
                      <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold/50 bg-charcoal/70 text-gold-light opacity-85 transition-opacity group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                        <span className="inline-block rounded-full border border-gold/50 bg-maroon-dark/80 px-3 py-0.5 text-xs font-bold text-gold-light backdrop-blur-sm">
                          {t(photo.title)}
                        </span>
                        <p className="mt-1.5 text-xs text-ivory/90 leading-[1.65]">
                          {t(photo.caption)}
                        </p>
                      </figcaption>
                    </div>
                  </button>
                </figure>
              ))}
            </div>

            {/* Bottom Wide Feature: Thotti Accompanying the Komaram */}
            {widePhoto && (
              <figure className="group relative overflow-hidden rounded-2xl border border-gold/40 bg-maroon-dark shadow-sanctum">
                <button
                  type="button"
                  onClick={() => openPhotoById(widePhoto.id)}
                  className="relative block w-full text-left focus:outline-none"
                >
                  <div className="relative overflow-hidden aspect-[16/10]">
                    <img
                      src={widePhoto.src}
                      alt={t(widePhoto.title)}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-charcoal/92 via-charcoal/20 to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold/50 bg-charcoal/70 text-gold-light opacity-85 transition-opacity group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                      <span className="inline-block rounded-full border border-gold/50 bg-maroon-dark/85 px-3.5 py-0.5 text-xs sm:text-sm font-bold text-gold-light backdrop-blur-sm">
                        {t(widePhoto.title)}
                      </span>
                      <p className="mt-1.5 text-xs sm:text-sm text-ivory/90 leading-[1.7] max-w-2xl">
                        {t(widePhoto.caption)}
                      </p>
                    </figcaption>
                  </div>
                </button>
              </figure>
            )}
          </RevealSection>
        </div>
      </div>

      <LightboxModal
        items={photos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </section>
  );
}
